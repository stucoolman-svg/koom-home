"use client";
import { useEffect, useMemo, useState } from "react";

export type CartItem={slug:string;name:string;image:string;detail:string;choice:string;price:number;quantity:number};
const key="koom-home-cart-v1";
const read=():CartItem[]=>{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return[]}};
const write=(items:CartItem[])=>{localStorage.setItem(key,JSON.stringify(items));if(items.length)localStorage.setItem("koom-cart-last-active",new Date().toISOString());else localStorage.removeItem("koom-cart-last-active");window.dispatchEvent(new Event("koom-cart"));};

export function addCartItem(item:CartItem){const items=read();const existing=items.find(row=>row.slug===item.slug&&row.choice===item.choice);if(existing)existing.quantity+=item.quantity;else items.push(item);write(items);}
export function setCartQuantity(slug:string,choice:string,quantity:number){const items=read().map(item=>item.slug===slug&&item.choice===choice?{...item,quantity}:item).filter(item=>item.quantity>0);write(items);}
export function clearCart(){write([]);}
export function useCart(){const [items,setItems]=useState<CartItem[]>([]);useEffect(()=>{const sync=()=>setItems(read());sync();window.addEventListener("storage",sync);window.addEventListener("koom-cart",sync);return()=>{window.removeEventListener("storage",sync);window.removeEventListener("koom-cart",sync);};},[]);return{items,count:items.reduce((sum,item)=>sum+item.quantity,0),total:items.reduce((sum,item)=>sum+item.price*item.quantity,0),setQuantity:setCartQuantity,clear:clearCart};}
