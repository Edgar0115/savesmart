import { Layout as AntLayout, Menu, Typography, Badge } from "antd";
import {
  AppstoreOutlined,
  SwapOutlined,
  RadarChartOutlined,
  UserOutlined,
  BellOutlined,
} from "@ant-design/icons";
import type { ReactNode } from "react";

const { Sider, Content } = AntLayout;
const { Text } = Typography;

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="fondo-app app-sin-scroll">
      <AntLayout className="app-layout">
        <Sider
          width={260}
          className="glass-sidebar"
          breakpoint="lg"
          collapsedWidth={0}
        >
          <div style={{ padding: 20 }}>
            {/* Marca */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: 1 }}>
                <span style={{ color: "#00d4ff" }}>SAVE</span>
                <span style={{ color: "#a855f7" }}>SMART</span>
              </div>
              <Text style={{ color: "#a1a1aa" }}>Tu futuro financiero</Text>
            </div>

            {/* Menú */}
            <Menu
              mode="inline"
              theme="dark"
              defaultSelectedKeys={["dashboard"]}
              style={{ background: "transparent" }}
              items={[
                { key: "dashboard", icon: <AppstoreOutlined />, label: "Dashboard" },
                { key: "transacciones", icon: <SwapOutlined />, label: "Transacciones" },
                { key: "analisis", icon: <RadarChartOutlined />, label: "Análisis IA" },
                { key: "perfil", icon: <UserOutlined />, label: "Perfil" },
                {
                  key: "notificaciones",
                  icon: (
                    <BellOutlined />
                  ),
                  label: "Notificaciones",
                },
              ]}
            />
          </div>
        </Sider>

        <Content className="contenido-principal">
          <div className="contenedor">
            {children}
          </div>
        </Content>
      </AntLayout>
    </div>
  );
}