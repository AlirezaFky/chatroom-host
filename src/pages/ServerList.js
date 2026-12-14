// base imports
import React, { useState, useEffect } from 'react';
import './styles/serverlist.scss';
import { useSearchParams } from 'react-router-dom';

// components
import ServerDetail from '../custom-components/ServerDetail';

// assets
import dummy from '../assets/dummy/PineTools.com_Picture2.png';
import dummy2 from '../assets/dummy/638398842855829311.jpeg';


function ServerList() 
{
  // classes
  class Server
  {
    constructor (server_id, name, desc, address, img, creator, head_admin, date_of_creation, number_of_admins, number_of_users, online_status, reporting_system)
    {
      this.server_id = server_id;
      this.name = name;
      this.address = address;
      this.desc = desc;
      this.img = img;
      this.creator = creator;
      this.head_admin = head_admin;
      this.date_of_creation = date_of_creation;
      this.number_of_admins = number_of_admins;
      this.number_of_users = number_of_users;
      this.online_status = online_status;
      this.reporting_system = reporting_system;
    }

    select()
    {
      set_selected_server({ server_id: this.server_id, name: this.name, desc: this.desc, address: this.address, img: this.img, creator: this.creator, head_admin: this.head_admin, date_of_creation: this.date_of_creation, number_of_admins: this.number_of_admins, number_of_users: this.number_of_users, online_status: this.online_status, reporting_system: this.reporting_system, show_details: this.show_details });
    }

    show_details()
    {
      // set_detail_panel_details({ server_id: this.server_id, name: this.name, desc: this.desc, address: this.address, img: this.img, creator: this.creator, head_admin: this.head_admin, date_of_creation: this.date_of_creation, number_of_admins: this.number_of_admins, number_of_users: this.number_of_users, online_status: this.online_status, reporting_system: this.reporting_system });
      set_show_detail_panel(true);
    }
  }

  // usestates
  const [servers, set_servers] = useState([new Server("asdsad", "ayoo", "asdasggg", "Nothingd", dummy, "PopularSun1", "VamPars", "14/12/2026", 5, 14, true, true), new Server("asdsadsss", "Mani", "Vel de", "Nothing2", undefined, "erfanmarvi001", "Papenos", "13/12/2026", 2, 5, false, false)]);
  const [selected_server, set_selected_server] = useState(new Server()); // info of the selected server
  const [panel_error, set_panel_error] = useState("");
  // const [detail_panel_details, set_detail_panel_details] = useState(new Server());
  const [show_detail_panel, set_show_detail_panel] = useState(false);


  //useeffects
    // useEffect(() => servers[0].show_details(), [])

  // vars and consts

  // render
  return (
    <div className="serverlist-container">
      <ServerDetail show_panel={show_detail_panel} server_id={selected_server.server_id} address={selected_server.address} name={selected_server.name} desc={selected_server.desc} img={selected_server.img} creator={selected_server.creator} head_admin={selected_server.head_admin} date_of_creation={selected_server.date_of_creation} number_of_admins={selected_server.number_of_admins} number_of_users={selected_server.number_of_users} online_status={selected_server.online_status} reporting_system={selected_server.reporting_system} on_close={() => set_show_detail_panel(false)} />
      {/* <ServerDetail show_panel={true} /> */}
      <div className="serverlist-container-top">
        <div>
          <div className="text-align-center"><h2>Server List</h2></div>
          <div className="panel1 serverlist-join-panel">
            <span>Name (optional):</span>
            <div className="field"><input className="input-field" placeholder="If you want to add a server to your list, enter a name (optional)" /></div>
            <span>Server Address:</span>
            <div className="field"><input className="input-field" placeholder="Enter your server address" /></div> <br />
            <div>
              <button className="btn2">Add to Serverlist</button>
              <button className="btn2">Join Chatroom</button>
            </div>
          </div>
          <span className="error-text margin-5px">{panel_error}</span>
          <div className="serverlist-menu">
            <button className={(selected_server.server_id) ? "btn2" : "btn2 btn2--disabled"}>Delete Selected</button>
            <button className={(selected_server.server_id) ? "btn2" : "btn2 btn2--disabled"}>Join Selected</button>
            <button className={(selected_server.server_id) ? "btn2" : "btn2 btn2--disabled"} onClick={(selected_server.server_id) ? () => selected_server.show_details() : () => {}}>Show Details</button>
            <button className={(selected_server.server_id) ? "btn2" : "btn2 btn2--disabled"} onClick={() => set_selected_server(new Server())}>Deselect Selected</button>
          </div>
        </div>
      </div>
      <div className="serverlist-container-middle">
        {
          servers.map((value, index) => 
          <div className={(value.server_id == selected_server.server_id) ? "serverlist-server serverlist-server--selected" : "serverlist-server"} onClick={() => value.select()}>
            {
              (value.img) ?
                <img src={value.img} className="serverlist-server-img" />
                :
                <div className="serverlist-img-placeholder">
                  <strong>?</strong>
                </div>
            }
            <div className="serverlist-server-desc">
              <strong style={{ fontSize: "20px" }}>{value.name}</strong>
              <span>{value.desc}</span>
            </div>
          </div>)
        }
      </div>
      <div className="serverlist-container-bottom"></div>
    </div>
  );
}

export default ServerList;