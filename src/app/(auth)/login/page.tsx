"use client";
import {
  Button,
  Checkbox,
  Divider,
  Input,
  Space,
  Typography,
} from "@arco-design/web-react";
import { useState } from "react";

const LoginForm = () => {
  const [checked, setChecked] = useState(false);
  return (
    <Space direction="vertical" size="large" className="w-3/4">
      <Typography.Title heading={5}>统一身份认证</Typography.Title>
      <Input placeholder="请输入用户名" />
      <Input type={checked ? "text" : "password"} placeholder="请输入密码" />
      <div className="flex">
        <Checkbox checked={checked} onChange={(checked) => setChecked(checked)}>
          显示密码
        </Checkbox>
        <div className="flex ml-auto">
          立即注册
          <Divider type="vertical" />
          忘记密码
        </div>
      </div>

      <Button type="primary" className="w-full">
        登录
      </Button>
    </Space>
  );
};

export default function LoginPage() {
  return (
    <div className="flex flex-row w-full">
      <div className="flex min-w-md items-center justify-center">
        <LoginForm />
      </div>
      <div className="flex-1 bg-[url('/bg.jpg')] bg-cover" />
    </div>
  );
}
