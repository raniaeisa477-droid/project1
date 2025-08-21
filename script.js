const images=[
    "https://almatar.com/blog/wp-content/uploads/2022/07/%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1.jpg",
    "https://alanantravel.com/wp-content/uploads/2023/10/pyramid-complex-aswan-city-by-nile-aerial-view-egypt-scaled.jpg.webp",
    "https://www.presidency.eg/media/93693/%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1-%D8%B9%D8%B1%D8%A8%D9%8A-jpg.jpg"
]
let i=0;
const slide=document.getElementById("slide");
slide.src=images[i];
setInterval(()=>{
i++;
if(i>=images.length){

    i=0;
}
slide.src=images[i];



},3000);