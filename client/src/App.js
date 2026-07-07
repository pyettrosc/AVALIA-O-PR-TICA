// feito
import React from "react";
import { Route, BrowserRouter, Routes } from "react-router-dom";
import HomePage from "./pages/main";
import Cadastro from "./pages/cadastro";
import Vagas from "./pages/vagas";
import Postar from "./pages/postar"; 

function App(){
   return(
       <BrowserRouter>
       <Routes>
           <Route  path="/" exact element = {< HomePage />}/>
           <Route  path="/registrar"  element = {< Cadastro />}/> 
           
           <Route  path="/vagas" exact element = {< Vagas />}/>
           <Route  path="/vagas/postar"  element = {< Postar />}/>
           </Routes>
       </BrowserRouter>
   )
}

export default App;