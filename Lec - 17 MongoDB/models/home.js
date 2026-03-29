// // Core Modules
// const db = require("../utils/databaseUtil");
// This written according to SQL
// module.exports = class Home {
//   constructor(houseName, price, location, rating, photoUrl, description, id) {
//     this.houseName = houseName;
//     this.price = price;
//     this.location = location;
//     this.rating = rating;
//     this.photoUrl = photoUrl;
//     this.description = description;
//     this.id = id;
//   }

//   save() {
//     const normalizeParams = (params) =>
//       params.map((v) => (v === undefined ? null : v));

//     if (this.id) { // update
//       return db.execute(
//         'UPDATE homes SET houseName=?, price=?, location=?, rating=?, photoUrl=?, description=? WHERE id=?',
//         normalizeParams([
//           this.houseName,
//           this.price,
//           this.location,
//           this.rating,
//           this.photoUrl,
//           this.description,
//           this.id,
//         ])
//       );

//     } else { // insert
//       return db.execute(
//         'INSERT INTO homes (houseName, price, location, rating, photoUrl, description) VALUES (?, ?, ?, ?, ?, ?)',
//         normalizeParams([
//           this.houseName,
//           this.price,
//           this.location,
//           this.rating,
//           this.photoUrl,
//           this.description,
//         ])
//       );
//     }
//   }

//   static fetchAll() {
//     return db.execute('SELECT * FROM homes');
//   }

//   static findById(homeId) {
//     return db.execute('SELECT * FROM homes WHERE id=?', [homeId]);
//   }

//   static deleteById(homeId) {
//     return db.execute('DELETE FROM homes WHERE id=?', [homeId]);
//   }
// };


// Write code for MongoDB
