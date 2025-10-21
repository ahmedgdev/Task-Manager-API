import mongoose from 'mongoose';
import validator from 'validator';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      minlength: 3,
      maxlength: 30,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      validate: validator.isEmail,
      maxlength: 254,
    },
    password: {
      type: String,
      minlength: 8,
      required: true,
      select: false,
    },
    oauth: {
      provider: {
        type: String,
        enum: ['google', 'facebook', 'github'],
      },
      id: String,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },

    passwordChangedAt: Date,
    passwordResetToken: String,
    passwordResetExpires: Date,
  },
  {
    timestamps: true,
    toObject: { virtuals: true },
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
        delete ret.password;
        delete ret.passwordChangedAt;
        delete ret.passwordResetToken;
        delete ret.passwordResetExpires;
        delete ret.active;
      },
    },
  }
);

// PRE-SAVE HOOK TO HASH PASSWORD
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    this.password = await bcrypt.hash(this.password, 12);
  } catch (err) {
    next(err);
  }
});

// PRE-SAVE HOOK TO UPDATE "passwordChangedAt" PROPERTY
userSchema.pre('save', function (next) {
  if (!this.isModified('password') || this.isNew) return next();
  this.passwordChangedAt = Date.now() - 1000;
  next();
});

// PRE-SAVE HOOK TO HIDE INACTIVE USERS
userSchema.pre(/^find/, function (next) {
  this.where({ isActive: true });
  next();
});

// INSTANCE METHOD TO COMPARE PASSWORDS
userSchema.methods.isCorrectPassword = async function (
  plainPassword,
  hashPassword
) {
  return await bcrypt.compare(plainPassword, hashPassword);
};

// INSTANCE METHOD TO CHECK IF USER CHANGED PASSWORD AFTER ISSUING CURRENT TOKEN
userSchema.methods.changedPasswordAfter = function (jwtTimestamp) {
  if (!this.passwordChangedAt) return false;

  const changedTimestamp = Math.floor(this.passwordChangedAt.getTime() / 1000);

  // Add a buffer of 1 second
  const bufferTime = 1;
  return jwtTimestamp < changedTimestamp - bufferTime;
};

// INNSTANCE METHOD TO CREATE PASSWORD RESET TOKEN
userSchema.methods.createPasswordResetToken = function () {
  const resetToken = crypto.randomBytes(32).toString('hex');
  this.passwordResetToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');
  this.passwordResetExpires = Date.now() + 10 * 60 * 1000;
  return resetToken;
};
const User = mongoose.model('User', userSchema);
export default User;
