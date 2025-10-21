import mongoose from 'mongoose';

const tagSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      lowercase: true,
      trim: true,
      required: true,
      min: 1,
      max: 50,
    },
    color: {
      type: String,
      validate: {
        validator: function (val) {
          return /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(val);
        },
        message: 'Color must be a valid hex code',
      },
      default: '#808080',
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      versionKey: false,
      transform: (doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
      },
    },
  }
);

tagSchema.index({ name: 1, user: 1 }, { unique: true });
const Tag = mongoose.model('Tag', tagSchema);
export default Tag;
