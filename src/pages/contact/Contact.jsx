import { Form, Input, Checkbox, Button } from "antd";
import { Link } from "react-router-dom";
import styles from "./Contact.module.css";

const { TextArea } = Input;

const Contact = () => {
  const onFinish = (values) => {
    console.log("Form data:", values);
  };

  return (
    <div className={styles.contact}>
      <div className={styles.left}>
        <h2>Contact Us</h2>
        <p>
          Got a question or found an issue? We’re here to help! Reach out to us
          for support, feedback, or to learn more about what ConvertPDFGo can do
          for you.
        </p>
      </div>

      <div className={styles.right}>
        <Form layout="vertical" onFinish={onFinish} className={styles.form}>
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please enter your name!" }]}
          >
            <Input placeholder="Name" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email!" },
              { type: "email", message: "Invalid email format!" },
            ]}
          >
            <Input placeholder="Email" />
          </Form.Item>

          <Form.Item
            label="Subject"
            name="subject"
            rules={[{ required: true, message: "Please enter a subject!" }]}
          >
            <Input placeholder="Subject" />
          </Form.Item>

          <Form.Item label="Message" name="message">
            <TextArea rows={4} placeholder="Message" />
          </Form.Item>

          <Form.Item
            name="agreement"
            valuePropName="checked"
            rules={[
              {
                validator: (_, value) =>
                  value
                    ? Promise.resolve()
                    : Promise.reject("You must accept terms and conditions"),
              },
            ]}
          >
            <Checkbox>
              I accept <Link to="/terms">Terms & Conditions</Link> and{" "}
              <Link to="/privacy">Legal & Privacy</Link>
            </Checkbox>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className={styles.submitBtn}
              block
            >
              Submit
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default Contact;
