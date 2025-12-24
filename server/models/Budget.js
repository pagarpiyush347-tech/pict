import mongoose from 'mongoose';

const budgetCategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  allocated: {
    type: Number,
    required: true
  },
  spent: {
    type: Number,
    default: 0
  },
  icon: {
    type: String,
    required: true
  },
  color: {
    type: String,
    required: true
  }
});

const budgetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  monthlyBudget: {
    type: Number,
    required: true,
    default: 0
  },
  categories: [budgetCategorySchema],
  month: {
    type: String,
    required: true,
    default: () => new Date().toISOString().slice(0, 7) // YYYY-MM format
  },
  totalExpenses: {
    type: Number,
    default: 0
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

const Budget = mongoose.model('Budget', budgetSchema);

export default Budget;
