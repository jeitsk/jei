const galeria = document.getElementById("galeria");
      const modal = document.getElementById("modal");
      const modalmidia= document.getElementById("modal-midia");
      const modaltitulo = document.getElementById("modal-titulo");
      const modaltexto = document.getElementById("modal-texto"); 
      const modalextras = document.getElementById("modal-extras");

    ///////ministura//////////
      portfolio.forEach((item)=>{
        const card=document.createElement("div");
        card.className="imagem;"
        let thumb;
        if(item.capavideo){
          thumb=document.createElement("video");
          thumb.src=item.capa;
          thumb.autoplay=true;
          thumb.loop=true;
          thumb.muted=true;
          thumb.playsInline=true;
        } else{
          thumb=document.createElement("img");
          thumb.src=(item.tipo==="video"||item.tipo==="iframe") ? item.capa : item.arquivo;
          thumb.alt=item.titulo;
        }
        card.appendChild(thumb);
        card.addEventListener("click",()=>{
          modaltitulo.textContent=item.titulo;
          modaltexto.textContent=item.descricao;
          //categoria de midia e extras (video, iframe, imagem)
          modalmidia.innerHTML="";
          modalextras.innerHTML="";
          if(item.tipo==="imagem"){
            const img = document.createElement("img");
            img.src=item.arquivo;
            modalmidia.appendChild(img);
          }else if(item.tipo==="video"){
            const video=document.createElement("video");
            video.src=item.arquivo;
            video.controls=true;
            video.autoplay=true;
            video.loop=true;
            modalmidia.appendChild(video);
          }else if(item.tipo==="iframe"){
            const iframe=document.createElement("iframe");
            iframe.src=item.arquivo;
            iframe.allow="autoplay; fullscreen";
            iframe.allowFullscreen=true;
            modalmidia.appendChild(iframe);
          }
          if(item.extras && item.extras.length>0){
              item.extras.forEach((extra)=>{
                if (extra.tipo==="imagem"){
                    const img = document.createElement("img");
                    img.src=extra.arquivo;
                    modalextras.appendChild(img);
                }
              });
          }
          
          modal.classList.add("aberta");
        });
        
        galeria.appendChild(card);
      });
    
    //fechar e pausar
    
      function fechar(){
        modal.classList.remove("aberta");
        modalmidia.innerHTML="";
      }
      document.getElementById("btn-fechar").addEventListener("click",fechar);
      modal.addEventListener("click",(e)=>{
        if (e.target===modal)fechar();
      });
      document.addEventListener("keydown",(e)=>{
        if(e.key==="Escape")fechar();
      });