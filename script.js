let t1= gsap.timeline();
t1.to(".fanta",{
  top:"135%",
  left:"21%",
  height:"410",
  rotate:"360deg",
  scrollTrigger:{
    trigger:".page2",
    scroller:"body",
    // markers:true,
    start:"35% 90%",
    end:"35% 40%",
    scrub:1
  }
},"fanta")
t1.to(".orange1",{
  top:"96%",
  left:"12%",
  height:"200",
  rotateX:"720deg",
  scrollTrigger:{
    trigger:".page2",
    scroller:"body",
    // markers:true,
    start:"35% 90%",
    end:"35% 40%",
    scrub:1
  }
},"fanta")

t1.to(".fanta",{
   top:"240%",
   left:"52.5%",
   duration:1,
  rotateY:"720deg",
    
    scrollTrigger:{
      trigger:".page3",
      scroller:"body",
      // markers:true,
      start:"55% 90%",
      end:"50% 59%",
      scrub:2,
    }
},"fanta")
t1.to("#coke",{
  top:"135%",
  left:"-14%",
  duration:1,
  rotate:"720deg",
   
   scrollTrigger:{
     trigger:".page3",
     scroller:"body",
     // markers:true,
     start:"55% 90%",
     end:"50% 59%",
     scrub:2,
   }
})
t1.to("#sprite",{
  top:"130%",
  left:"-160%",
  rotate:"-720deg",
  duration:1,
   scrollTrigger:{
     trigger:".page3",
     scroller:"body",
     // markers:true,
     start:"55% 90%",
     end:"50% 59%",
     scrub:2,
   }
})
t1.from(".text",{
    left:"-100%",
    duration:1,
    
    stagger:0.5,
    scrollTrigger:{
      trigger:".page3",
      scroller:"body",
      // markers:true,
      start:"55% 90%",
      end:"50% 59%",
      scrub:2
    }
})