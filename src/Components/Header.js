import React from 'react';
import '../style/Header.css';
import menu from '../img/menu.png';
import logo from '../img/logo.png';
import { SearchOutlined } from '@ant-design/icons';
import { UserOutlined } from '@ant-design/icons';

function Header() {
    return (
        <header>
                <section className="header-container">
                    <div className="zone">
                        <img src={menu} alt="Menu" />
                        <p>Menu</p>
                    </div>

                    <img className="imagLogo" src={logo} alt="Logo" />

                    <div className="zone2" idName>
                        <div className="search">
                            <p>Conta Globo</p>
                            <SearchOutlined style={{ color: '#1677ff', fontSize: 20 }} />
                        </div>

                        <div className="search">
                            <p>Busca</p>
                            <UserOutlined style={{ color: '#1677ff', fontSize: 20 }} />
                        </div>
                    </div>
                </section>
        </header>
    );
}

export default Header;
