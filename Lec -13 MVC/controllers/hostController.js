const Home = require("../models/home")
exports.getAddHome = (req, res ,next)=> { // add-home get ki hai 
    // res.sendFile(path.join(rootDir,'./views/addHome.html'));
    res.render('host/addHome', {PageTitle : 'AddHome',
        currentPage: 'addHome'
    });
}

exports.getHostHomes = (req, res , next)=>{
    // res.sendFile(path.join(__dirname , '../views/home.html'));
    Home.fetchAll(registeredHomes => res.render('host/host-home-list', {
      registeredHomes : registeredHomes,
      PageTitle : 'Host Homes List',
      currentPage: 'host-homes'
    }));
      // res.sendFile(path.join(rootDir, './views/home.html'));
    
};

exports.postAddHome = (req, res ,next)=> { // add-home post ki hai
  const {houseName,
    price, location, rating, photoUrl} = req.body;
   const home = new Home(houseName,
    price, location, rating, photoUrl)
   home.save();

    res.render('host/home-added',{PageTitle : 'HomeAdded Successfully',
        currentPage: 'homeadded'
    });
}

