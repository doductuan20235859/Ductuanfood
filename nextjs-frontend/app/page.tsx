"use client"; // <-- BẮT BUỘC: Đánh dấu đây là Client Component

import { Typography } from "antd";
import HomePage from "./components/layout/homepage";
import { auth, signIn } from "@/app/auth";
const { Title } = Typography;
export default async function Home() {
  const session = await auth();
  return (
    <>
      <Title level={2} style={{ margin: 0 }}>
        DucTuanFood
      </Title>
      <div></div>
      <HomePage />
    </>
  );
}
