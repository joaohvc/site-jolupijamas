import { useState } from "react";
import banner1 from "./bannerImagens/banner1.gif";
import banner2 from "./bannerImagens/banner2.gif";

function Banner() {
  const [img1, setImg1] = useState(true);
  const [img2, setImg2] = useState(false);

  function Banner1() {
    if (img1 === true) {
      return (
        <div>
          <img src={banner1} alt="" />
        </div>
      );
    }
  }
  function Banner2() {
    if (img2 === true) {
      return (
        <div>
          <img src={banner2} alt="" />
          <img src="" alt="" />
          <img src="" alt="" className="z-0"/>
        </div>
      );
    }
  }
  function Radio1(){
    setImg2(true)
    setImg1(false)
  }
  function Radio2(){
    setImg2(false)
    setImg1(true)
  }

  return (
    <div>
    {Banner1()}
    {Banner2()}
    <div className="flex w-screen justify-center">
    <input onClick={Radio1} name="a" type="radio" className="cursor-pointer mr-2 " />
    <input onClick={Radio2} name="a" type="radio" className="cursor-pointer" />
    </div>
    </div>
  )
}

export default Banner;
