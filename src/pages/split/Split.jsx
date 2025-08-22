import React, { useState } from "react";
import {
  Layout,
  Card,
  Button,
  Slider,
  Divider,
  Row,
  Col,
  Progress,
  Typography,
  Space,
} from "antd";
import {
  ScissorOutlined,
  DownloadOutlined,
  DeleteOutlined,
  FilePdfOutlined,
} from "@ant-design/icons";
import styles from "./Split.module.css";
import PdfUpload from "../../components/upload/Upload";
const { Content } = Layout;
const { Text } = Typography;
const PdfSplitter = () => {
  const [file, setFile] = useState(null);
  const [splitRange, setSplitRange] = useState([1, 1]);
  const [maxPages, setMaxPages] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileUpload = (uploadedFile) => {
    setFile(uploadedFile);

    const pageCount = Math.floor(Math.random() * 91) + 10;
    setMaxPages(pageCount);
    setSplitRange([1, pageCount]);
  };

  const simulateSplitProcess = () => {
    setIsProcessing(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <Layout className={styles.layout}>
      <Content className={styles.content}>
        <Row gutter={[24, 24]} className={styles.mainRow}>
          <Col xs={24} md={12}>
            <Card title="Upload PDF" className={styles.uploadCard}>
              <PdfUpload onFileUpload={handleFileUpload} />

              {file && (
                <div className={styles.fileInfo}>
                  <Space>
                    <FilePdfOutlined
                      style={{ color: "#ff4d4f", fontSize: "20px" }}
                    />
                    <div>
                      <Text strong>{file.name}</Text>
                      <br />
                      <Text type="secondary">{maxPages} pages</Text>
                    </div>
                  </Space>
                </div>
              )}
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card title="Split Options" className={styles.optionsCard}>
              {file ? (
                <>
                  <Text>Select pages to extract:</Text>
                  <Slider
                    range
                    min={1}
                    max={maxPages}
                    value={splitRange}
                    onChange={setSplitRange}
                    className={styles.slider}
                    tooltip={{ formatter: (value) => `Page ${value}` }}
                  />

                  <div className={styles.rangeDisplay}>
                    <Text>
                      Extracting pages: {splitRange[0]} to {splitRange[1]}
                    </Text>
                    <Text type="secondary">
                      ({splitRange[1] - splitRange[0] + 1} pages total)
                    </Text>
                  </div>

                  <Divider />

                  <Space direction="vertical" style={{ width: "100%" }}>
                    <Button
                      type="primary"
                      icon={<ScissorOutlined />}
                      size="large"
                      onClick={simulateSplitProcess}
                      loading={isProcessing}
                      block
                    >
                      Split PDF
                    </Button>

                    {isProcessing && (
                      <Progress percent={progress} status="active" />
                    )}

                    {progress === 100 && (
                      <Button
                        type="default"
                        icon={<DownloadOutlined />}
                        size="large"
                        block
                        className={styles.downloadBtn}
                      >
                        Download Split Files
                      </Button>
                    )}
                  </Space>
                </>
              ) : (
                <div className={styles.placeholder}>
                  <Text type="secondary">
                    Upload a PDF file to enable split options
                  </Text>
                </div>
              )}
            </Card>
          </Col>
        </Row>

        {progress === 100 && (
          <Card title="Split Results" className={styles.resultsCard}>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Card
                  size="small"
                  title="Part 1.pdf"
                  extra={<DownloadOutlined className={styles.downloadIcon} />}
                  className={styles.resultFile}
                  actions={[<DeleteOutlined key="delete" />]}
                >
                  Pages {splitRange[0]}-{Math.floor(splitRange[1] / 4)}
                  <br />
                  <Text type="secondary">2.4 MB</Text>
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Card
                  size="small"
                  title="Part 2.pdf"
                  extra={<DownloadOutlined className={styles.downloadIcon} />}
                  className={styles.resultFile}
                  actions={[<DeleteOutlined key="delete" />]}
                >
                  Pages {Math.floor(splitRange[1] / 4) + 1}-
                  {Math.floor(splitRange[1] / 2)}
                  <br />
                  <Text type="secondary">2.1 MB</Text>
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Card
                  size="small"
                  title="Part 3.pdf"
                  extra={<DownloadOutlined className={styles.downloadIcon} />}
                  className={styles.resultFile}
                  actions={[<DeleteOutlined key="delete" />]}
                >
                  Pages {Math.floor(splitRange[1] / 2) + 1}-
                  {Math.floor((splitRange[1] * 3) / 4)}
                  <br />
                  <Text type="secondary">1.8 MB</Text>
                </Card>
              </Col>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Card
                  size="small"
                  title="Part 4.pdf"
                  extra={<DownloadOutlined className={styles.downloadIcon} />}
                  className={styles.resultFile}
                  actions={[<DeleteOutlined key="delete" />]}
                >
                  Pages {Math.floor((splitRange[1] * 3) / 4) + 1}-
                  {splitRange[1]}
                  <br />
                  <Text type="secondary">2.3 MB</Text>
                </Card>
              </Col>
            </Row>
          </Card>
        )}
      </Content>
    </Layout>
  );
};

export default PdfSplitter;
