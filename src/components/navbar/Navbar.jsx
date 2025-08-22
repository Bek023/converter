import React, { useState } from "react";
import { Layout, Menu, Button, Dropdown, Drawer, Space } from "antd";
import { MenuOutlined, GlobalOutlined } from "@ant-design/icons";
import { Link, useNavigate, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";
import logo from "../../assets/images/logo.png";

const { Header } = Layout;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const showDrawer = () => setOpen(true);
  const onClose = () => setOpen(false);

  const handleMenuClick = ({ key }) => {
    navigate(`/${key}`);
    onClose(); // Close drawer on mobile after selection
  };

  const menuItems = [
    { key: "merge", label: "MERGE PDF" },
    { key: "split", label: "SPLIT PDF" },
    { key: "word", label: "WORD TO PDF" },
    {
      key: "convert",
      label: "CONVERT PDF",
      children: [
        { key: "toWord", label: "PDF to Word" },
        { key: "toExcel", label: "PDF to Excel" },
      ],
    },
    {
      key: "all",
      label: "ALL PDF TOOLS",
      children: [
        { key: "compress", label: "Compress PDF" },
        { key: "unlock", label: "Unlock PDF" },
      ],
    },
  ];

  const langMenu = (
    <Menu
      items={[
        { key: "en", label: "English" },
        { key: "ru", label: "Русский" },
        { key: "uz", label: "O‘zbekcha" },
      ]}
    />
  );

  return (
    <Layout>
      <Header className={styles.navbar}>
        {/* Logo with Link to home */}
        <div className={styles.logoContainer}>
          <Link to="/">
            <img src={logo} alt="logo" className={styles.logo} />
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className={styles.desktopMenu}>
          <Menu
            mode="horizontal"
            items={menuItems}
            className={styles.menu}
            selectedKeys={[location.pathname.substring(1)]}
            onClick={handleMenuClick}
          />
        </div>

        {/* Right side */}
        <Space>
          <Button type="text">Login</Button>
          <Button type="primary" shape="round">
            Sign up
          </Button>
          <Dropdown overlay={langMenu} placement="bottomRight">
            <Button icon={<GlobalOutlined />} />
          </Dropdown>
          <Button
            className={styles.mobileMenuBtn}
            type="text"
            icon={<MenuOutlined />}
            onClick={showDrawer}
          />
        </Space>
      </Header>

      {/* Mobile Drawer */}
      <Drawer
        title="Menu"
        placement="right"
        onClose={onClose}
        open={open}
        bodyStyle={{ padding: 0 }}
      >
        <Menu
          mode="inline"
          items={menuItems}
          selectedKeys={[location.pathname.substring(1)]}
          onClick={handleMenuClick}
        />
      </Drawer>
    </Layout>
  );
};

export default Navbar;
