const Home = require("../models/home")

exports.getIndex = (req, res , next)=>{
    // res.sendFile(path.join(__dirname , '../views/home.html'));
    Home.fetchAll(registeredHomes => res.render('store/index', {
      registeredHomes : registeredHomes,
      PageTitle : 'airbnb Home',
      currentPage: 'index'
    }));
      // res.sendFile(path.join(rootDir, './views/home.html'));
    
};

exports.getHomes = (req, res , next)=>{
    // res.sendFile(path.join(__dirname , '../views/home.html'));
    Home.fetchAll(registeredHomes => res.render('store/home-list', {
      registeredHomes : registeredHomes,
      PageTitle : 'Home List',
      currentPage: 'Home'
    }));
      // res.sendFile(path.join(rootDir, './views/home.html'));
    
};

exports.getBookings = (req, res , next)=>{
  res.render('store/bookings', {
      PageTitle : 'My Bookings',
      currentPage: 'Bookings'
    });
      // res.sendFile(path.join(rootDir, './views/home.html'));
};

exports.getFavouriteList = (req, res , next)=>{
 Home.fetchAll(registeredHomes => res.render('store/favourite-list', {
      registeredHomes : registeredHomes,
      PageTitle : 'MY Favourites',
      currentPage: 'favourites'
    }));
    
};