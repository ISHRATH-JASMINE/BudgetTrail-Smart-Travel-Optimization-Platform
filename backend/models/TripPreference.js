import mongoose from 'mongoose';

const tripPreferenceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Trip preferences must belong to a registered user'],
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
    budget: {
      type: Number,
      required: [true, 'Please specify a trip budget in INR'],
      min: [0, 'Budget cannot be a negative value'],
    },
    preferredTransport: {
      type: String,
      required: [true, 'Please select your preferred mode of transport'],
      enum: {
        values: [
          'Train (IRCTC Sleeper/AC)',
          'Bus (State Transport/Private Luxury)',
          'Flight',
          'Cab',
        ],
        message: '{VALUE} is not a valid preferred transport option. Select from Train, Bus, Flight, or Cab.',
      },
    },
    foodPreference: {
      type: String,
      required: [true, 'Please select your food preference'],
      enum: {
        values: ['Veg', 'Non-Veg', 'Jain', 'No Preference'],
        message: '{VALUE} is not a valid food preference. Select from Veg, Non-Veg, Jain, or No Preference.',
      },
    },
    hotelType: {
      type: String,
      required: [true, 'Please select your accommodation type preference'],
      enum: {
        values: [
          'Dharamshala/Hostel',
          'Budget Guest House',
          '3-Star Hotel',
          'Luxury Resort',
        ],
        message: '{VALUE} is not a valid hotel type. Select from Dharamshala/Hostel, Budget Guest House, 3-Star Hotel, or Luxury Resort.',
      },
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

const TripPreference = mongoose.model('TripPreference', tripPreferenceSchema);

export default TripPreference;
