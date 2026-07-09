import mongoose from 'mongoose';

const itineraryDaySchema = new mongoose.Schema({
  day: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  activities: {
    type: [String],
    default: [],
  },
});

const tripSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'A trip must belong to a registered user'],
    },
    source: {
      type: String,
      required: [true, 'Please specify the source Indian city'],
      trim: true,
    },
    destination: {
      type: String,
      required: [true, 'Please specify the destination Indian city'],
      trim: true,
    },
    visitingPlace: {
      type: String,
      trim: true,
      default: '',
    },
    startDate: {
      type: Date,
      required: [true, 'Please specify the trip start date'],
    },
    endDate: {
      type: Date,
      required: [true, 'Please specify the trip end date'],
      validate: {
        validator: function (value) {
          if (!this.startDate) return true;
          return new Date(value) >= new Date(this.startDate);
        },
        message: 'End date must be on or after start date',
      },
    },
    totalBudget: {
      type: Number,
      required: [true, 'Please specify a total budget in INR'],
      min: [1, 'Total budget must be a positive number greater than 0'],
    },
    travelersCount: {
      type: Number,
      required: [true, 'Please specify the number of travelers'],
      min: [1, 'Travelers count must be at least 1'],
      default: 1,
    },
    preferredTransport: {
      type: String,
      required: [true, 'Please select your preferred mode of transport'],
      enum: [
        'Train (IRCTC Sleeper/AC)',
        'Bus (State Transport/Private Luxury)',
        'Flight',
        'Cab',
      ],
    },
    hotelPreference: {
      type: String,
      required: [true, 'Please select your hotel type preference'],
      enum: [
        'Dharamshala/Hostel',
        'Budget Guest House',
        '3-Star Hotel',
        'Luxury Resort',
      ],
    },
    foodPreference: {
      type: String,
      required: [true, 'Please select your food preference'],
      enum: ['Veg', 'Non-Veg', 'Jain', 'No Preference'],
    },
    allocatedBudget: {
      transport: { type: Number, required: true },
      accommodation: { type: Number, required: true },
      food: { type: Number, required: true },
      sightseeing: { type: Number, required: true },
      emergencyBuffer: { type: Number, required: true },
    },
    classification: {
      type: String,
      required: true,
      enum: ['Shoestring/Backpacker', 'Comfort/Value', 'Luxury'],
    },
    itinerary: {
      type: [itineraryDaySchema],
      default: [],
    },
    status: {
      type: String,
      required: true,
      enum: ['Draft', 'Saved'],
      default: 'Draft',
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


const Trip = mongoose.model('Trip', tripSchema);

export default Trip;
