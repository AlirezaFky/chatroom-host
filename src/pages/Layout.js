// base imports
import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom'; // renders other pages that are children of this page
import './styles/layout.scss';

// assets
import ic_home from '../assets/icons/home.png';


function Layout() 
{
  // usestates
  const [page_history, set_page_history] = useState([]);
  const [current_page_index, set_current_page_index] = useState(0);
  const [skip_updating_page_history, set_skip_updating_page_history] = useState(false);

  // navigation and location
  const redirect = useNavigate();
  const location = useLocation();

  useEffect(() => handle_page_load(location.pathname), [location.pathname]);

  // functions
  function handle_page_load(pathname)
  {
    // handles page changes and updates the array so the user can come back to a page.

    if (pathname == page_history[page_history.length - 1]) return;
    if (skip_updating_page_history)
    {
      set_skip_updating_page_history(false);
      return;
    }
    

    let new_page_history = [];

    if (page_history.length >= 5) new_page_history = page_history.slice(1, 5);
    else new_page_history = page_history;

    new_page_history.push(pathname);

    console.log(new_page_history);

    set_current_page_index(new_page_history.length - 1);
    set_page_history(new_page_history);
  }

  function handle_changing_pages(is_forward)
  {
    if (is_forward)
    {
      if (current_page_index == page_history.length - 1) return;

      set_skip_updating_page_history(true);
      redirect(page_history[current_page_index + 1]);
      set_current_page_index(current_page_index + 1);
    }
    else
    {
      if (current_page_index == 0) return;

      set_skip_updating_page_history(true);
      redirect(page_history[current_page_index - 1]);
      set_current_page_index(current_page_index - 1);
    }
  }

  return (
    <div className="layout-container">
      <div className="layout-menu">
        <div className="layout-menu-left"><strong>Chatroom Host</strong></div>
        <div className="layout-menu-right">
          <button className="btn1" onClick={() => redirect("/")}><img src={ic_home} style={{ width: "20px" }} /></button>
          <button className={(current_page_index == 0) ? "btn1 btn1--disabled" : "btn1"} onClick={() => handle_changing_pages(false)}><strong>{"<"}</strong></button>
          <button className={(current_page_index < page_history.length - 1) ? "btn1" : "btn1 btn1--disabled"} onClick={() => handle_changing_pages(true)}><strong>{">"}</strong></button>
        </div>
      </div>
      <div className="layout-content">
        <Outlet />
      </div>
      <div className="layout-bottom">
        <span className="color-gray" style={{ fontSize: "12px" }}>Made by <strong className="color-gray">AlirezaFky</strong>; GitHub: github.com/AlirezaFky</span>
      </div>
    </div>
  );
}

export default Layout;