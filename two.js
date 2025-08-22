let canvas=document.querySelector('canvas')
let context = canvas.getContext('2d')

let frames = {
    currentIndex:0,
    maxIndex:257
}
let images =[]
let imagesLoaded=0
function perload(){
    for(let i=1; i<=frames.maxIndex; i++){
        let imageUrl = `./compressed_images/frame_${i.toString().padStart(4,"0")}.png`;
        let img = new Image()
        img.src= imageUrl;
        img.onload=function(){
            imagesLoaded++;
            if(imagesLoaded === frames.maxIndex){
                loadImages(frames.currentIndex);
                startAnimation();
            }
        }
        images.push(img)
    }
}


function loadImages(index){
    if(index>=0 && index<=frames.maxIndex){
        let img = images[index]
        canvas.width= window.innerWidth;
        canvas.height=window.innerHeight;
        let scaleX= canvas.width/img.width
        let scaleY=canvas.height/img.height
        let scale = Math.max(scaleX,scaleY)

        let newWidth=img.width*scale
        let newHeight=img.height*scale

        let offsetX =(canvas.width-newWidth)/2;
        let offsetY=(canvas.height-newHeight)/2;

        context.clearRect(0,0, canvas.width, canvas.height);
        context.imageSmoothingEnabled=true;
        context.imageSmoothingQuality="high"
        context.drawImage(img, offsetX, offsetY,newWidth,newHeight)
    }
}
perload()

function startAnimation(){
    let t1=gsap.timeline({
        scrollTrigger:{
            trigger:".parent",
            start:"top top",
            scrub:2,
            end:"bottom bottom"
        }
    })
    function updateAnimation(index){
        return{
            currentIndex:index,
            ease:"linear",
            onUpdate:function(){
                loadImages(Math.floor(frames.currentIndex))
            }
        }
    }
    t1
    .to(frames,updateAnimation(40),"a")
    .to(".animate1", {opacity:0, ease:"linear"},"a")

    .to(frames,updateAnimation(55),"b")
    .to(".animate2", {opacity:1, ease:"linear"},"b")

    .to(frames,updateAnimation(70),"c")
    .to(".animate2", {opacity:0, ease:"linear"},"c")

    .to(frames,updateAnimation(85),"d")
    .to(".animate3", {opacity:1, ease:"linear"},"d")

    .to(frames,updateAnimation(100),"e")
    .to(".animate3", {opacity:0, ease:"linear"},"e")

    .to(frames,updateAnimation(115),"f")
    .to(".panel", {x:"0%", ease:"expo"},"f")

    .to(frames,updateAnimation(130),"g")
    .to(".panel", {opacity:1, ease:"linear"},"g")

    .to(frames,updateAnimation(145),"h")
    .to(".panel", {opacity:0, ease:"linear"},"h")

    .to(frames,updateAnimation(160),"i")
    .to("canvas", {scale:.6, ease:"linear"},"i")

    .to(frames,updateAnimation(175),"j")
    .to(".panelism", {opacity:1, ease:"linear"},"j")

    .to(frames,updateAnimation(190),"j")
    .to(".panelism span", {width:100, ease:"expo"},"j")

    .to(frames,updateAnimation(205),"k")
    .to("canvas", {scale:1, ease:"linear"},"k")

    .to(frames,updateAnimation(257),"l")
    .to(".panelism", {scale:2, ease:"linear"},"l")
}