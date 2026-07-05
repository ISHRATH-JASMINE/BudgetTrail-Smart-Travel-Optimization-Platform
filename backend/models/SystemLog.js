import mongoose from 'mongoose';

const systemLogSchema = new mongoose.Schema(
  {
    timestamp: {
      type: Date,
      default: Date.now,
    },
    level: {
      type: String,
      enum: ['info', 'warning', 'error', 'success'],
      default: 'info',
    },
    message: {
      type: String,
      required: [true, 'Please provide a log message'],
    },
    is_demo: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

const SystemLog = mongoose.model('SystemLog', systemLogSchema);

export default SystemLog;
