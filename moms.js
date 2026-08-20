"use strict";

const klik = document.querySelector("button");
const input = document.querySelector("input");

klik.addEventListener("click", moms);

function moms(price, moms = 1.25) {
  price = input.value;
  console.log(price * moms);
}
