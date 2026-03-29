exports.pageNotFound = (req, res , next)=>{
    // res.status(404).sendFile(path.join(rootDir,'./views/404.html'));
    res.status(404).render('404',{PageTitle : 'Page Not Found',
        currentPage: '404'
    });
 }