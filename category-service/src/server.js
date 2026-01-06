const app = require('./app');
require('dotenv').config();

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🚀 Category Service running on port ${PORT}`);
});
