"use client";
import React, { useEffect, useRef, useState } from "react";
import thumbnail from "/public/images/thumbnail.webp";
import Image from "next/image";

export default function Video() {
  const [modalOpen, setModalOpen] = useState(false);

  const trigger = useRef(null);
  const modal = useRef(null);
  const videoRef = useRef(null);

  // Close on click outside
  useEffect(() => {
    const clickHandler = ({ target }) => {
      if (!modal.current) return;
      if (
        !modalOpen ||
        modal.current.contains(target) ||
        trigger.current.contains(target)
      )
        return;
      setModalOpen(false);
    };
    document.addEventListener("click", clickHandler);
    return () => document.removeEventListener("click", clickHandler);
  });

  // Close if the esc key is pressed
  useEffect(() => {
    const keyHandler = ({ keyCode }) => {
      if (!modalOpen || keyCode !== 27) return;
      setModalOpen(false);
    };
    document.addEventListener("keydown", keyHandler);
    return () => document.removeEventListener("keydown", keyHandler);
  });

  // Control video playback based on modalOpen state
  useEffect(() => {
    if (modalOpen) {
      if (videoRef.current) {
        videoRef.current.play();
      }
    } else {
      if (videoRef.current) {
        videoRef.current.pause();
      }
    }
  }, [modalOpen]);

  return (
    <div className="relative w-[55%] h-[670px] md:flex md:justify-center md:items-center hidden overflow-hidden rounded-t-xl rounded-br-xl rounded-bl-[40%] -mr-5 -mt-8 p-24">
      <Image
        src={thumbnail}
        alt=""
        className="absolute w-full h-full object-cover opacity-65"
      />

      <button
        ref={trigger}
        onClick={() => setModalOpen(true)}
        className="relative flex justify-center cursor-pointer items-center focus:outline-none focus-visible:ring focus-visible:ring-indigo-300 rounded-3xl group"
        aria-controls="modal"
        aria-label="Regarder la vidéo de présentation"
      >
        <svg
          className="pointer-events-none group-hover:scale-110 transition-transform duration-300 ease-in-out"
          xmlns="http://www.w3.org/2000/svg"
          width="72"
          height="72"
        >
          <circle className="fill-Calm-Azure" cx="36" cy="36" r="36" />
          <path
            className="fill-white drop-shadow-2xl"
            d="M44 36a.999.999 0 0 0-.427-.82l-10-7A1 1 0 0 0 32 29V43a.999.999 0 0 0 1.573.82l10-7A.995.995 0 0 0 44 36V36c0 .001 0 .001 0 0Z"
          />
        </svg>
      </button>
      <div
        className={`fixed left-0 top-0 flex h-full min-h-screen w-full z-50 items-center justify-center bg-dark/90 px-4 py-5 ${
          modalOpen ? "block" : "hidden"
        }`}
      >
        <div
          ref={modal}
          onFocus={() => setModalOpen(true)}
          onBlur={() => setModalOpen(false)}
          className="w-full max-w-[770px] rounded-[20px] overflow-hidden "
        >
          <video ref={videoRef} className="w-full h-auto" loop controls preload="none" poster="/images/thumbnail.webp">
            <source src="/presentation.mp4" type="video/mp4" />
            Votre navigateur ne peut pas lire cette vidéo.
          </video>
        </div>
      </div>
    </div>
  );
}
