"use client";
import { Layout } from "antd";

const AdminFooter = () => {
  const { Footer } = Layout;

  return (
    <>
      <Footer style={{ textAlign: "center" }}>
        DucTuanFood {new Date().getFullYear()} Created by DucTuanFood
      </Footer>
    </>
  );
};

export default AdminFooter;
