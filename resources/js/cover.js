export default function Cover(){

    const items=document.querySelectorAll("[data-anim]");

    items.forEach((item,index)=>{

        item.style.opacity=0;

        setTimeout(()=>{

            item.classList.add("anim-up");

        },250+(index*250));

    });

    const button=document.querySelector(".cover__button");

    if(button){

        button.addEventListener("click",()=>{

            document.body.classList.add("opening");

            setTimeout(()=>{

                window.scrollTo({

                    top:window.innerHeight,

                    behavior:"smooth"

                });

            },700);

        });

    }

}