const mongoose = require('mongoose');

// Frontend එකේ අපි යවන formData වල නම් වලට හරියටම ගැලපෙන Schema එක
const productSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String, 
    required: true 
  },
  price: { 
    type: Number, 
    required: true 
  },
  category: { 
    type: String, 
    required: true,
    // අපි Frontend එකේ dropdown එකේ දාපු category ටිකම මෙතන තියෙන්න ඕනේ
    enum: ['Robotics', 'Computers', 'Displays', 'RC Gaming']
  },
  image: { 
    type: String, 
    required: true 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Product', productSchema);