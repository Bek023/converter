import React, { useState } from "react";
import { Tabs, InputNumber, Button, Checkbox, Radio } from "antd";
import styles from "./Split.module.css";

const { TabPane } = Tabs;

const SplitOptions = ({ onSplit }) => {
  const [ranges, setRanges] = useState([{ from: 1, to: 2 }]);
  const [pages, setPages] = useState([]);
  const [mergeIntoOne, setMergeIntoOne] = useState(false);

  const addRange = () => {
    setRanges([...ranges, { from: 1, to: 1 }]);
  };

  const handleRangeChange = (index, key, value) => {
    const newRanges = [...ranges];
    newRanges[index][key] = value;
    setRanges(newRanges);
  };

  const handleSplit = () => {
    onSplit({ ranges, pages, mergeIntoOne });
  };

  return (
    <div className={styles.container}>
      <Tabs defaultActiveKey="1">
        {/* --- RANGE TAB --- */}
        <TabPane tab="Range" key="1">
          {ranges.map((range, index) => (
            <div key={index} className={styles.rangeRow}>
              <span>Range {index + 1}:</span>
              <InputNumber
                min={1}
                value={range.from}
                onChange={(val) => handleRangeChange(index, "from", val)}
              />
              <span>to</span>
              <InputNumber
                min={1}
                value={range.to}
                onChange={(val) => handleRangeChange(index, "to", val)}
              />
            </div>
          ))}
          <Button onClick={addRange} style={{ marginTop: "10px" }}>
            Add Range
          </Button>
        </TabPane>

        {/* --- PAGES TAB --- */}
        <TabPane tab="Pages" key="2">
          <Radio.Group
            onChange={(e) => setPages(e.target.value === "all" ? [] : [2, 4])}
            defaultValue="all"
          >
            <Radio value="all">Extract all pages</Radio>
            <Radio value="select">Select pages</Radio>
          </Radio.Group>
          {pages.length > 0 && (
            <InputNumber
              style={{ marginTop: "10px" }}
              placeholder="e.g. 2,4"
              onChange={(val) => setPages([val])}
            />
          )}
        </TabPane>
      </Tabs>

      <Checkbox
        checked={mergeIntoOne}
        onChange={(e) => setMergeIntoOne(e.target.checked)}
        style={{ marginTop: "10px" }}
      >
        Merge all ranges into one PDF
      </Checkbox>

      <Button
        type="primary"
        size="large"
        className={styles.splitBtn}
        onClick={handleSplit}
      >
        Split PDF
      </Button>
    </div>
  );
};

export default SplitOptions;
