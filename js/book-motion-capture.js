// 过场使用有界画布快照，避免 PNG 编码、图片解码和幕后重复渲染。作者：wwj
(() => {
  class BookMapCapture {
    constructor(motion) {
      this.motion=motion;
      for(const key of ['$portalImg','$spreadImg']) {
        const canvas=document.createElement('canvas');
        canvas.setAttribute('aria-hidden','true');
        motion[key].replaceWith(canvas);motion[key]=canvas;
      }
    }
    capture() {
      const atlas=window.vnEngine?.atlas;
      if(!atlas?.webglReady||!atlas.$canvas)return false;
      try {
        atlas.renderer.render(atlas.scene,atlas.camera);
        const src=atlas.$canvas;
        const scale=Math.min(1,1280/src.width,800/src.height);
        const width=Math.max(1,Math.round(src.width*scale));
        const height=Math.max(1,Math.round(src.height*scale));
        for(const target of [this.motion.$portalImg,this.motion.$spreadImg]) {
          target.width=width;target.height=height;
          const image=target===this.motion.$portalImg?src:this.motion.$portalImg;
          target.getContext('2d',{alpha:false}).drawImage(image,0,0,width,height);
        }
        this.atlas=atlas;atlas.bookMotionHold=true;
        if(atlas.rafId){cancelAnimationFrame(atlas.rafId);atlas.rafId=null;}
        return true;
      } catch(error){console.warn('[BookMotion] Map capture',error);return false;}
    }
    release() {
      for(const target of [this.motion.$portalImg,this.motion.$spreadImg]) {
        target.width=1;target.height=1;
      }
      if(this.atlas)this.atlas.bookMotionHold=false;
      if(this.atlas?.isOpen&&!document.hidden&&!this.atlas.rafId)this.atlas.loop();
      this.atlas=null;
    }
  }
  window.BookMapCapture=BookMapCapture;
})();
