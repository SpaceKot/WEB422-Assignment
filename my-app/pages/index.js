/*********************************************************************************
 *  WEB422 – Assignment 3
 *
 *  I declare that this assignment is my own work in accordance with Seneca's
 *  Academic Integrity Policy:
 *
 *  https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
 *
 *  Name: Maksim Voronov Student ID: 188371231 Date: 12..2026
 * 
 * Vercel App (Deployed) Link: _____________________________________________________
 *
 ********************************************************************************/

import { useForm } from "react-hook-form";
import { useRouter } from "next/router";
import { Form, Button, Row, Col } from "react-bootstrap";
import PageHeader from "@/components/PageHeader";

export default function Home() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      author: "",
      title: "",
      subject: "",
      language: "",
      first_publish_year: "",
    },
  });

  function submitForm(data) {
    router.push({
      pathname: "/books",
      query: Object.fromEntries(Object.entries(data).filter(([key, value]) => value !== "")),
    });
  }

  return (
    <>
      <PageHeader text="Search for Books" subtext="Browse the Open Library collection by author, title, subject and more" />

      <Form onSubmit={handleSubmit(submitForm)}>
        <Row>
          <Col xs={12}>
            <Form.Group className="mb-3">
              <Form.Label>Author</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                className={errors.author ? "is-invalid" : ""}
                {...register("author", { required: true })}
              />
              {errors.author?.type === "required" && (
                <div className="invalid-feedback">Author is required</div>
              )}
            </Form.Group>
          </Col>
          <Col lg={6}>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control type="text" placeholder="" {...register("title")} />
            </Form.Group>
          </Col>
          <Col lg={6}>
            <Form.Group className="mb-3">
              <Form.Label>Subject (contains)</Form.Label>
              <Form.Control type="text" placeholder="" {...register("subject")} />
            </Form.Group>
          </Col>
          <Col lg={6}>
            <Form.Group className="mb-3">
              <Form.Label>Language Code</Form.Label>
              <Form.Control type="text" placeholder="" {...register("language")} />
            </Form.Group>
          </Col>
          <Col lg={6}>
            <Form.Group className="mb-3">
              <Form.Label>First Published (Year)</Form.Label>
              <Form.Control type="text" placeholder="" {...register("first_publish_year")} />
            </Form.Group>
          </Col>
        </Row>
        <br />
        <Button variant="primary" type="submit" disabled={Object.keys(errors).length > 0}>
          Search
        </Button>
      </Form>
    </>
  );
}