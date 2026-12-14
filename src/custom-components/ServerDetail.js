// base imports
import React, { useState, useEffect } from 'react';
import './styles/serverdetail.scss';

// assets
import ic_cross from '../assets/icons/cross.png';


function ServerDetail({ show_panel = false, server_id = "?", address = "?", name = "?", desc = "?", img = undefined, creator = "?", head_admin = "?", date_of_creation = "?", number_of_admins = "?", number_of_users = "?", online_status = "?", reporting_system = "?", on_close }) 
{
  // useeffects
  useEffect(() => 
  {
    if (isNaN(Number(online_status)) || isNaN(Number(reporting_system)))
    {
      console.log("Please enter a number on the fields that are asked.", "Please also only pass 0 or 1 on the 'online_status' and 'reporting_system' properties.")
    }
  }, []);

  return (
    <div style={(show_panel) ? { } : { display: "none" }} className="serverdetail-container">
        <div className="panel1 serverdetail-panel">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2>Server Details</h2>
              <button className="btn3 btn-x" onClick={on_close}>
                <img src={ic_cross} />
              </button>
            </div>
            <div className="serverdetail-minor">
                {
                  (img != "" && img != undefined) ?
                    <img src={img} className="serverlist-server-img" />
                    :
                    <div className="serverlist-img-placeholder"><strong>?</strong></div>
                }
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <strong style={{ fontSize: "20px" }}>{name}</strong>
                  <span>{desc}</span>
                </div>
            </div>
            <br />
            <div className="serverdetail-major">
              <div className="serverdetail-major-info">
                <span>
                  <strong>Server Address: </strong><span>{address}</span>
                </span>
              </div>
              <div className="serverdetail-major-info">
                <span>
                  <strong>Server ID: </strong><span>{server_id}</span>
                </span>
                <span>
                  <strong>Status: </strong><span>Access Granted</span>
                </span>
              </div>
              <div className="serverdetail-major-info">
                <span>
                  <strong>Creator: </strong><span>{creator}</span>
                </span>
                <span>
                  <strong>Head Admin: </strong><span>{head_admin}</span>
                </span>
              </div>
              <div className="serverdetail-major-info">
                <span>
                  <strong>Date Of Creation: </strong><span>{date_of_creation}</span>
                </span>
                <span>
                  <strong>Number of Admins: </strong><span>{number_of_admins}</span>
                </span>
              </div>
              <div className="serverdetail-major-info">
                <span>
                  <strong>Number of Users: </strong><span>{number_of_users}</span>
                </span>
                <span>
                  <strong>Online Status: </strong>{(Number(online_status)) ? <span style={{ color: "lightgreen" }}>online</span> : <span style={{ color: "red" }}>offline</span>}
                </span>
              </div>
              <div className="serverdetail-major-info">
                <span>
                  <strong>Reporting Status: </strong>
                  {
                    (Number(reporting_system)) ?
                      <span>This chatroom has a dedicated reporting system. (It is not guaranteed that the system works.)</span>
                      :
                      <span>This chatroom does not have a reporting system.</span>
                  }
                </span>
              </div>
            </div>
            <br />
            <span className="gray-text">DO NOT join chatrooms with illegal discussions! Report illegal discussions to the authorities.</span>
        </div>
    </div>
  );
}

export default ServerDetail;