// base imports
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles/home.scss';

// assets
import ic_join from '../assets/icons/join.png';
import ic_plus from '../assets/icons/plus.png';
import ic_user from '../assets/icons/user.png';


function Home() 
{

  // classes
  class Menu_Item
  {
    constructor (name, icon, url)
    {
      this.name = name;
      this.icon = icon;
      this.url = url;
    }
  }

  // vars and consts
  const menu_items = [
    new Menu_Item("Join A Chatroom", ic_join, "/serverlist"),
    new Menu_Item("Create A Chatroom", ic_plus, "create-server"),
    new Menu_Item("Customize Profile", ic_user, "profile")
  ];

  // navigation
  const redirect = useNavigate();

  return (
    <div className="home-container">
      <h3>Chatroom Host</h3>
      <span>This app is a simple chatroom loader made by <strong>AlirezaFky</strong> using ReactJS+ElectronJS</span> <br />
      <span>You can join, or host a server of your own. Note that the server you will be hosting, has to be hosted on a 3rd-party server. This app only handles loading and rendering.</span>
      <br /> <br />
      <strong>This app, is not responsible for any type of abuse in any chatroom, and it does not have the nessecary tools to moderate them! Please join any chatroom, cautiously.</strong>
      <br /> <br />
      <div className="home-menu">
        {
          menu_items.map((value) =>
          <button className="home-menu-btn" onClick={() => redirect(value.url)}>
            <img src={value.icon} style={{ width: "30px", margin: "5px" }} />
            <h2>{value.name}</h2>
          </button>)
        }
      </div>
    </div>
  );
}

export default Home;