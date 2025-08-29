let tl = gsap.timeline();

tl.to(".product1.layer1", {
  duration: 1.5,
  scale: 1.3,
  opacity: 0.6,
  ease: "power2.out"
})
.to(".product1.layer2", {
  duration: 1.5,
  scale: 1.3,
  opacity: 0.8,
  ease: "power2.out"
}, "-=0.8")
.to(".product1.layer3", {
  duration: 1.5,
  scale: 1,
  opacity: 1,
  ease: "power2.out"
}, "-=0.8")
.to(".product1.layer3", { duration: 1 }); 

tl.to(".product2.layer1", {
  duration: 1.5,
  scale: 1.3,
  opacity: 0.6,
  ease: "power2.out"
}, "-=0.5")
.to(".product2.layer2", {
  duration: 1.5,
  scale: 1.3,
  opacity: 0.8,
  ease: "power2.out"
}, "-=0.8")
.to(".product2.layer3", {
  duration: 1.5,
  scale: 1,
  opacity: 1,
  ease: "power2.out"
}, "-=0.8")
.to(".product2.layer3", { duration: 1 }); 

tl.to(".product1", {
  duration: 1.5,
  opacity: 0,
  ease: "power2.out"
}, "<");

tl.to(".product3.layer1", {
  duration: 1.5,
  scale: 1.3,
  opacity: 0.6,
  ease: "power2.out"
}, "-=0.5")
.to(".product3.layer2", {
  duration: 1.5,
  scale: 1.3,
  opacity: 0.8,
  ease: "power2.out"
}, "-=0.8")
.to(".product3.layer3", {
  duration: 1.5,
  scale: 1,
  opacity: 1,
  ease: "power2.out"
}, "-=0.8")
.to(".product3.layer3", { duration: 1 }); 

tl.to(".product2", {
  duration: 1.5,
  opacity: 0,
  ease: "power2.out"
}, "<");

tl.to(".product3", {
  duration: 1.5,
  opacity: 0,
  ease: "power2.out"
});

tl.to(".logo", {
  duration: 1.5,
  opacity: 1,
  scale: 1.5,
  top: "50%",
  left: "50%",
  bottom: "auto",
  right: "auto",
  x: "-50%",
  y: "-50%",
  ease: "power3.out"
});
