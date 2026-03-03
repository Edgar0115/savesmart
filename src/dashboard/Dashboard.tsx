import React, { useMemo, useState } from "react";
import {
  Button,
  Card,
  Col,
  Divider,
  List,
  Progress,
  Row,
  Space,
  Tag,
  Typography,
  Tooltip,
} from "antd";
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  TrophyOutlined,
  HistoryOutlined,
  WalletOutlined,
  PieChartOutlined,
  SafetyCertificateOutlined,
  StarOutlined,
  FireOutlined,
  CheckCircleOutlined,
  CrownOutlined,
  ThunderboltOutlined,
  GiftOutlined,
} from "@ant-design/icons";
import { Layout } from "../layout/Layout";

const { Title, Text } = Typography;

type Movimiento = {
  id: string;
  tipo: "gasto" | "ingreso";
  categoria: string;
  descripcion: string;
  monto: number;
  fecha: string; // ISO
};

type Insignia = {
  id: string;
  nombre: string;
  descripcion: string;
  desbloqueada: boolean;
  icono: React.ReactNode;
  progreso?: number; // 0-100 (opcional)
};

function dinero(n: number) {
  return n.toLocaleString("es-MX", { style: "currency", currency: "MXN" });
}

function formatearFecha(iso: string) {
  return new Date(iso).toLocaleString("es-MX");
}

function KpiCard(props: {
  titulo: string;
  valor: string;
  etiqueta: string;
  colorEtiqueta: "green" | "red" | "cyan" | "gold";
  icono: React.ReactNode;
  glow?: "primario" | "secundario" | "acento";
}) {
  const glowClass =
    props.glow === "primario"
      ? "glow-primario"
      : props.glow === "secundario"
      ? "glow-secundario"
      : props.glow === "acento"
      ? "glow-acento"
      : "";

  return (
    <Card className="glass tarjeta-kpi tarjeta-compacta">
      <Space
        align="start"
        style={{ width: "100%", justifyContent: "space-between" }}
      >
        <div className={`icono-kpi ${glowClass}`}>{props.icono}</div>

        {/* Si en algún momento quieres volver a mostrar Tags, descomenta esto:
        <Tag color={props.colorEtiqueta} className="etiqueta-pill">
          {props.etiqueta}
        </Tag>
        */}
      </Space>

      <div style={{ marginTop: 10 }}>
        <div className="texto-muted">{props.titulo}</div>
        <div className="kpi-valor">{props.valor}</div>
      </div>
    </Card>
  );
}

function InsigniaItem({ item }: { item: Insignia }) {
  return (
    <Tooltip
      title={
        <div style={{ maxWidth: 220 }}>
          <div style={{ fontWeight: 800 }}>{item.nombre}</div>
          <div style={{ opacity: 0.85 }}>{item.descripcion}</div>

          {typeof item.progreso === "number" && !item.desbloqueada && (
            <div style={{ marginTop: 8 }}>
              <Progress
                percent={Math.round(item.progreso)}
                size="small"
                showInfo={false}
                strokeColor="#00d4ff"
                trailColor="rgba(255,255,255,0.08)"
              />
            </div>
          )}
        </div>
      }
    >
      <div
        className={`insignia ${
          item.desbloqueada ? "insignia-on" : "insignia-off"
        }`}
      >
        <div className="insignia-icono">{item.icono}</div>
        <div className="insignia-nombre">{item.nombre}</div>
      </div>
    </Tooltip>
  );
}

export function Dashboard() {
  const [movimientos] = useState<Movimiento[]>([
    {
      id: "1",
      tipo: "gasto",
      categoria: "Comida",
      descripcion: "Tacos y refresco",
      monto: 120,
      fecha: new Date().toISOString(),
    },
    {
      id: "2",
      tipo: "ingreso",
      categoria: "Sueldo",
      descripcion: "Pago quincenal",
      monto: 4500,
      fecha: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    },
    {
      id: "3",
      tipo: "gasto",
      categoria: "Transporte",
      descripcion: "Uber",
      monto: 85,
      fecha: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    },
    {
      id: "4",
      tipo: "gasto",
      categoria: "Suscripciones",
      descripcion: "Streaming mensual",
      monto: 199,
      fecha: new Date(Date.now() - 1000 * 60 * 60 * 50).toISOString(),
    },
  ]);

  // Insignias (mock por ahora)
  const [insignias] = useState<Insignia[]>([
    {
      id: "i1",
      nombre: "Primer paso",
      descripcion: "Registra tu primer movimiento.",
      desbloqueada: true,
      icono: <StarOutlined />,
    },
    {
      id: "i2",
      nombre: "Ahorrista",
      descripcion: "Ahorra $500 en el mes.",
      desbloqueada: true,
      icono: <SafetyCertificateOutlined />,
    },
    {
      id: "i3",
      nombre: "Sin gastos hormiga",
      descripcion: "7 días sin compras pequeñas.",
      desbloqueada: false,
      progreso: 40,
      icono: <CheckCircleOutlined />,
    },
    {
      id: "i4",
      nombre: "Modo fuego",
      descripcion: "Registra 10 movimientos seguidos.",
      desbloqueada: false,
      progreso: 70,
      icono: <FireOutlined />,
    },
    {
      id: "i5",
      nombre: "Presupuesto pro",
      descripcion: "No exceder el presupuesto del mes.",
      desbloqueada: false,
      progreso: 55,
      icono: <CrownOutlined />,
    },
    {
      id: "i6",
      nombre: "Racha",
      descripcion: "Registra movimientos 5 días seguidos.",
      desbloqueada: false,
      progreso: 20,
      icono: <ThunderboltOutlined />,
    },
    {
      id: "i7",
      nombre: "Meta alcanzada",
      descripcion: "Cumple una meta de ahorro.",
      desbloqueada: false,
      progreso: 10,
      icono: <TrophyOutlined />,
    },
    {
      id: "i8",
      nombre: "Recompensa",
      descripcion: "Crea tu primera meta.",
      desbloqueada: false,
      progreso: 0,
      icono: <GiftOutlined />,
    },
  ]);

  const resumen = useMemo(() => {
    const gastos = movimientos
      .filter((m) => m.tipo === "gasto")
      .reduce((acc, m) => acc + m.monto, 0);

    const ingresos = movimientos
      .filter((m) => m.tipo === "ingreso")
      .reduce((acc, m) => acc + m.monto, 0);

    const balance = ingresos - gastos;
    const ahorro = Math.max(balance, 0);

    const metaAhorro = 1500;
    const progresoAhorro =
      metaAhorro > 0 ? Math.min((ahorro / metaAhorro) * 100, 100) : 0;

    const presupuesto = 3000;
    const usoPresupuesto =
      presupuesto > 0 ? Math.min((gastos / presupuesto) * 100, 100) : 0;

    return {
      gastos,
      ingresos,
      balance,
      ahorro,
      metaAhorro,
      progresoAhorro,
      presupuesto,
      usoPresupuesto,
    };
  }, [movimientos]);

  return (
    <Layout>
      <div className="dashboard-grid">
        {/* HEADER */}
        <div className="dashboard-header">
          <div>
            <Title level={1} className="titulo-dashboard">
              Inicio
            </Title>
            <Text className="texto-muted">
              Controla tus gastos, registra ingresos y avanza en tus metas.
            </Text>
          </div>

          <Tag
            color={resumen.balance >= 0 ? "cyan" : "red"}
            className="etiqueta-pill"
          >
            {resumen.balance >= 0 ? "Balance estable" : "Balance en riesgo"}
          </Tag>
        </div>

        {/* TOP: HERO + KPIs */}
        <Row gutter={[14, 14]} className="fila-superior">
          {/* HERO */}
          <Col xs={24} lg={14}>
            <Card className="glass hero-fintech hero-alto">
              <div className="orbe orbe-1" />
              <div className="orbe orbe-2" />

              <div style={{ position: "relative" }}>
                <Title level={3} style={{ margin: 0, color: "#f5f5f5" }}>
                  ¡Bienvenido de vuelta!
                </Title>
                <Text className="texto-muted">
                  Hoy vas bien: revisa tus movimientos y ajusta tu presupuesto si
                  es necesario.
                </Text>

                <Space wrap style={{ marginTop: 12 }}>
                  <Button
                    size="middle"
                    className="btn-fintech btn-primario glow-primario"
                    icon={<ArrowDownOutlined />}
                  >
                    Registrar gasto
                  </Button>

                  <Button
                    size="middle"
                    className="btn-fintech btn-secundario glow-secundario"
                    icon={<ArrowUpOutlined />}
                  >
                    Registrar ingreso
                  </Button>

                  <Button
                    size="middle"
                    className="btn-fintech btn-neutro"
                    icon={<TrophyOutlined />}
                  >
                    Ver metas
                  </Button>
                </Space>

                <Divider
                  style={{
                    borderColor: "rgba(255,255,255,0.06)",
                    margin: "10px 0",
                  }}
                />

                {/* Meta y presupuesto */}
                <Row gutter={[12, 12]}>
                  <Col xs={24} md={12}>
                    <Card className="glass subcard tarjeta-compacta">
                      <Space
                        style={{
                          width: "100%",
                          justifyContent: "space-between",
                        }}
                      >
                        <Space>
                          <SafetyCertificateOutlined
                            style={{ color: "#10b981" }}
                          />
                          <Text style={{ color: "#f5f5f5", fontWeight: 700 }}>
                            Meta de ahorro
                          </Text>
                        </Space>
                        <Text className="texto-muted">
                          {dinero(resumen.metaAhorro)}
                        </Text>
                      </Space>

                      <div style={{ marginTop: 10 }}>
                        <Progress
                          percent={Math.round(resumen.progresoAhorro)}
                          showInfo={false}
                          strokeColor="#10b981"
                          trailColor="rgba(255,255,255,0.08)"
                        />
                        <div className="meta-linea">
                          <span>Actual: {dinero(resumen.ahorro)}</span>
                          <span>{Math.round(resumen.progresoAhorro)}%</span>
                        </div>
                      </div>
                    </Card>
                  </Col>

                  <Col xs={24} md={12}>
                    <Card className="glass subcard tarjeta-compacta">
                      <Space
                        style={{
                          width: "100%",
                          justifyContent: "space-between",
                        }}
                      >
                        <Space>
                          <PieChartOutlined style={{ color: "#f59e0b" }} />
                          <Text style={{ color: "#f5f5f5", fontWeight: 700 }}>
                            Presupuesto
                          </Text>
                        </Space>
                        <Text className="texto-muted">
                          {dinero(resumen.presupuesto)}
                        </Text>
                      </Space>

                      <div style={{ marginTop: 10 }}>
                        <Progress
                          percent={Math.round(resumen.usoPresupuesto)}
                          showInfo={false}
                          strokeColor="#f59e0b"
                          trailColor="rgba(255,255,255,0.08)"
                        />
                        <div className="meta-linea">
                          <span>Gasto: {dinero(resumen.gastos)}</span>
                          <span>{Math.round(resumen.usoPresupuesto)}%</span>
                        </div>
                      </div>
                    </Card>
                  </Col>
                </Row>
              </div>
            </Card>
          </Col>

          {/* KPIs */}
          <Col xs={24} lg={10}>
            <div className="kpi-grid kpi-alto">
              <KpiCard
                titulo="Gastos del mes"
                valor={dinero(resumen.gastos)}
                etiqueta="Salidas"
                colorEtiqueta="red"
                glow="primario"
                icono={
                  <WalletOutlined style={{ color: "#ef4444", fontSize: 22 }} />
                }
              />
              <KpiCard
                titulo="Ahorro del mes"
                valor={dinero(resumen.ahorro)}
                etiqueta="Positivo"
                colorEtiqueta="green"
                glow="acento"
                icono={
                  <SafetyCertificateOutlined
                    style={{ color: "#10b981", fontSize: 22 }}
                  />
                }
              />
              <KpiCard
                titulo="Ingresos del mes"
                valor={dinero(resumen.ingresos)}
                etiqueta="Entradas"
                colorEtiqueta="green"
                glow="secundario"
                icono={
                  <ArrowUpOutlined style={{ color: "#10b981", fontSize: 22 }} />
                }
              />
              <KpiCard
                titulo="Balance"
                valor={dinero(resumen.balance)}
                etiqueta={resumen.balance >= 0 ? "Estable" : "En riesgo"}
                colorEtiqueta={resumen.balance >= 0 ? "cyan" : "red"}
                icono={
                  <WalletOutlined style={{ color: "#00d4ff", fontSize: 22 }} />
                }
              />
            </div>
          </Col>
        </Row>

        {/* BOTTOM: Movimientos izquierda + Insignias derecha */}
        <Row gutter={[14, 14]} style={{ marginTop: 14 }}>
          {/* MOVIMIENTOS */}
          <Col xs={24} lg={16}>
            <Card
              className="glass"
              title={
                <Space>
                  <HistoryOutlined />
                  <span style={{ color: "#f5f5f5" }}>Últimos movimientos</span>
                </Space>
              }
              extra={
                <Text className="texto-muted">Últimos {movimientos.length}</Text>
              }
              classNames={{ body: "card-body-sin-padding" }}
            >
              <div className="lista-scroll">
                <List
                  dataSource={movimientos}
                  locale={{
                    emptyText: (
                      <span className="texto-muted">
                        Aún no hay movimientos registrados.
                      </span>
                    ),
                  }}
                  renderItem={(m) => {
                    const esGasto = m.tipo === "gasto";
                    return (
                      <List.Item
                        style={{
                          borderColor: "rgba(255,255,255,0.06)",
                          paddingLeft: 16,
                          paddingRight: 16,
                        }}
                      >
                        <div className="item-movimiento">
                          <Tag
                            color={esGasto ? "red" : "green"}
                            className="etiqueta-pill"
                            style={{ marginTop: 2 }}
                          >
                            {esGasto ? "Gasto" : "Ingreso"}
                          </Tag>

                          <div className="mov-info">
                            <div className="mov-titulo">{m.descripcion}</div>
                            <div className="mov-meta">
                              {m.categoria} • {formatearFecha(m.fecha)}
                            </div>
                          </div>

                          <div
                            className={`mov-monto ${
                              esGasto ? "monto-negativo" : "monto-positivo"
                            }`}
                          >
                            {esGasto ? "-" : "+"}
                            {dinero(m.monto)}
                          </div>
                        </div>
                      </List.Item>
                    );
                  }}
                />
              </div>
            </Card>
          </Col>

          {/* INSIGNIAS */}
          <Col xs={24} lg={8}>
            <Card
              className="glass"
              title={
                <Space>
                  <TrophyOutlined />
                  <span style={{ color: "#f5f5f5" }}>Insignias</span>
                </Space>
              }
              extra={
                <Text className="texto-muted">
                  {insignias.filter((i) => i.desbloqueada).length}/{insignias.length}
                </Text>
              }
            >
              <div className="insignias-grid">
                {insignias.map((i) => (
                  <InsigniaItem key={i.id} item={i} />
                ))}
              </div>

              <Divider
                style={{
                  borderColor: "rgba(255,255,255,0.06)",
                  margin: "12px 0",
                }}
              />

              <Text className="texto-muted" style={{ fontSize: 12 }}>
                Tip: pasa el mouse sobre una insignia para ver el detalle.
              </Text>
            </Card>
          </Col>
        </Row>
      </div>
    </Layout>
  );
}