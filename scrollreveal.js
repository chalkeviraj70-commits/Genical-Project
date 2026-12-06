const isMobile = window.matchMedia('(max-width: 768px)').matches;
const isTablet = window.matchMedia('(max-width: 1024px)').matches;

// Scale distances by screen size
const dist = (desktop) =>
  isMobile ? '40px' : isTablet ? '80px' : desktop;

ScrollReveal().reveal(".nav" ,{
    delay: 100,
    origin: 'top' ,
     duration: isMobile ? 1000 : 2000,
    // easing: 'cubic-bezier(0.5, 0, 0, 1)',
    interval: 600,
   distance: '100px',
   opacity: 0,
   reset: false
})
ScrollReveal().reveal(".topphototext #toph3" ,{
    delay: 100,
    origin: 'left' ,
     duration: isMobile ? 1000 : 2000,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '500px',
   opacity: 0,
   duration: 1500,
    scale: 0.8,
   reset: false
})
ScrollReveal().reveal(".topphototext h1" ,{
    delay: 100,
  duration: isMobile ? 1000 : 2000,
    
    origin: 'right' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 800,
   distance: '200px',
   opacity: 0,
   reset: false
})
ScrollReveal().reveal(".topphototext p" ,{
    delay: 100,
 duration: isMobile ? 1000 : 2000,
    origin: 'right' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 600,
   distance: '100px',
   opacity: 0,
   
   reset: false
})
ScrollReveal().reveal(".topphotobutton", {
      delay: 100,
    duration: isMobile ? 1000 : 2000,
    origin: 'bottom' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 600,
   distance: '100px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal(".nav" ,{
    delay: 100,
    origin: 'top' ,
     duration: isMobile ? 1000 : 2000,
    // easing: 'cubic-bezier(0.5, 0, 0, 1)',
    interval: 600,
   distance: '100px',
   opacity: 0,
   reset: false
})
ScrollReveal().reveal(".topphototext h3" ,{
    delay: 150,
    origin: 'left' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 800,
   duration: isMobile ? 1000 : 2000,
   opacity: 0,
   duration: 1500,
    scale: 10.85,
   reset: false
})
ScrollReveal().reveal(".topphototext h1" ,{
    delay: 100,
   duration: isMobile ? 1000 : 2000,
    origin: 'right' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 800,
   distance: '200px',
   opacity: 0,
   reset: false
})
ScrollReveal().reveal(".topphototext p" ,{
    delay: 150,
   duration: isMobile ? 1000 : 2000,
    origin: 'right' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 600,
   distance: '100px',
   opacity: 0,
   
   reset: false
})
ScrollReveal().reveal("#i1", {
      delay: 100,
    duration: isMobile ? 1000 : 2000,
    origin: 'left' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 600,
   distance: '100px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal("#i2", {
      delay: 100,
   duration: isMobile ? 1000 : 2000,
    origin: 'bottom' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 600,
   distance: '100px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal("#i3", {
      delay: 150,
   duration: isMobile ? 1000 : 2000,
    origin: 'right' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 600,
   distance: '100px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal(".aleft", {
      delay: 100,
   duration: isMobile ? 1000 : 2000,
    origin: 'left' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 800,
   distance: '200px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal(".aright", {
      delay: 100,
 duration: isMobile ? 1000 : 2000,
    origin: 'right' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal(".client" , {
      delay: 100,
 duration: isMobile ? 1000 : 2000,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})

ScrollReveal().reveal("#up" , {
      delay: 100,
    duration: isMobile ? 1000 : 2000,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal("#down" , {
      delay: 100,
   duration: isMobile ? 1000 : 2000,
    origin: 'bottom' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal("#up2" , {
      delay: 100,
   duration: isMobile ? 1000 : 2000,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal("#down2" , {
      delay: 100,
   duration: isMobile ? 1000 : 2000,
    origin: 'bottom' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal(".gridbox" , {
      delay: 100,
     duration: isMobile ? 1000 : 2000,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 200,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal(".cleft" , {
      delay: 200,
   duration: isMobile ? 1000 : 2000,
    origin: 'left' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal(".cright ,#h31 ,#h111 ,#pp" , {
      delay: 100,
 duration: isMobile ? 1000 : 2000,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal(".vision" , {
      delay: 100,
     duration: isMobile ? 1000 : 2000,
    origin: 'left' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal(".mission" , {
      delay: 100,
   duration: isMobile ? 1000 : 2000,
    origin: 'right' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal(".bar1" , {
      delay: 100,
  duration: isMobile ? 1000 : 2000,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal(".bar2" , {
      delay: 100,
     duration: isMobile ? 1000 : 2000,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal(".bar3" , {
      delay: 100,
 duration: isMobile ? 1000 : 2000,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal(".con" , {
      delay: 100,
 duration: isMobile ? 1000 : 2000,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal("#f1" , {
      delay: 100,
 duration: isMobile ? 1000 : 2000,
    origin: 'left' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal("#f2" , {
      delay: 100,
  duration: isMobile ? 1000 : 2000,
    origin: 'bottom' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal("#f3" , {
      delay: 100,
 duration: isMobile ? 1000 : 2000,
    origin: 'right' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal("#hp1" , {
      delay: 100,
   duration: isMobile ? 1000 : 2000,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal("#hp2" ,{
    delay: 100,
    origin: 'left' ,
     duration: isMobile ? 1000 : 2000,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 800,
   distance: '500px',
   opacity: 0,
   duration: 1500,
    scale: 0.8,
   reset: false
})
ScrollReveal().reveal("#hpb" , {
      delay: 100,
   duration: isMobile ? 1000 : 2000,
    origin: 'bottom' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '180px',
   opacity: 0,
   
   reset: false

})
ScrollReveal().reveal("#sp1" ,{
    delay: 100,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '500px',
   opacity: 0,
  duration: isMobile ? 1000 : 2000,
    scale: 0.8,
   reset: false
})
ScrollReveal().reveal("#sp22" ,{
    delay: 100,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '500px',
   opacity: 0,
 duration: isMobile ? 1000 : 2000,
    scale: 0.8,
   reset: false
})
ScrollReveal().reveal("#sp2" ,{
    delay: 100,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '500px',
   opacity: 0,
  duration: isMobile ? 1000 : 2000,
    scale: 0.8,
   reset: false
})
ScrollReveal().reveal(".box1" ,{
    delay: 100,
    origin: 'bottom' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 800,
   distance: '500px',
   opacity: 0,
 duration: isMobile ? 1000 : 2000,
    scale: 0.8,
   reset: false
})
ScrollReveal().reveal(".appointment" ,{
    delay: 100,
    origin: 'left' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '500px',
   opacity: 0,
   duration: isMobile ? 1000 : 2000,
    scale: 0.8,
   reset: false
})
ScrollReveal().reveal(".partleft" ,{
    delay: 100,
    origin: 'left' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '500px',
   opacity: 0,
   duration: isMobile ? 1000 : 2000,
    // scale: 0.8,
   reset: false
})
ScrollReveal().reveal(".partright" ,{
    delay: 100,
    origin: 'right' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 800,
   distance: '500px',
   opacity: 0,
   duration: isMobile ? 1000 : 2000,
    scale: 0.8,
   reset: false
})
ScrollReveal().reveal(".topphototext h3" ,{
    delay: 100,
    origin: 'left' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 800,
   distance: '500px',
   opacity: 0,
  duration: isMobile ? 1000 : 2000,
    scale: 0.8,
   reset: false
})
ScrollReveal().reveal(".ourb" ,{
    delay: 100,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 800,
   distance: '500px',
   opacity: 0,
 duration: isMobile ? 1000 : 2000,
    scale: 0.8,
   reset: false
})
ScrollReveal().reveal("#bp1" ,{
    delay: 100,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    // interval: 800,
   distance: '500px',
   opacity: 0,
 duration: isMobile ? 1000 : 2000,
    scale: 0.8,
   reset: false
})
ScrollReveal().reveal(".blogbox" ,{
    delay: 100,
    origin: 'bottom' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 800,
   distance: '500px',
   opacity: 0,
 duration: isMobile ? 1000 : 2000,
    scale: 0.8,
   reset: false
})
ScrollReveal().reveal(".foot1" ,{
    delay: 100,
    origin: 'top' ,
    // easing: 'cubic-bezier(1, 0, 0, 1)',
    interval: 800,
   distance: '500px',
   opacity: 0,
 duration: isMobile ? 1000 : 2000,
    // scale: 0.8,
   reset: false
})

window.addEventListener("load", function () {
    ScrollReveal.sync();
});
