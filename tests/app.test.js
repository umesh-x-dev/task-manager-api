const request = require("supertest");
const app = require("../app");

describe("Task Manager API", () => {
    test("GET / returns running message", async () => {
        const res = await request(app).get("/");
        expect(res.statusCode).toBe(200);
        expect(res.text).toBe("Task Manager API is running!");
    });

    test("GET /health returns ok", async () => {
        const res = await request(app).get("/health");
        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({ status: "ok" });
    });

    test("GET /tasks returns a list", async () => {
        const res = await request(app).get("/tasks");
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    test("POST /tasks creates a task", async () => {
        const res = await request(app)
            .post("/tasks")
            .send({ title: "Write tests" });
        expect(res.statusCode).toBe(201);
        expect(res.body.title).toBe("Write tests");
        expect(res.body.completed).toBe(false);
    });

    test("POST /tasks without title returns 400", async () => {
        const res = await request(app).post("/tasks").send({});
        expect(res.statusCode).toBe(400);
    });

    test("PUT /tasks/:id updates a task", async () => {
        const res = await request(app)
            .put("/tasks/1")
            .send({ completed: true });
        expect(res.statusCode).toBe(200);
        expect(res.body.completed).toBe(true);
    });

    test("PUT /tasks/:id returns 404 for missing task", async () => {
        const res = await request(app).put("/tasks/999").send({ title: "x" });
        expect(res.statusCode).toBe(404);
    });

    test("DELETE /tasks/:id deletes a task", async () => {
        const res = await request(app).delete("/tasks/2");
        expect(res.statusCode).toBe(200);
        expect(res.body.message).toBe("Task deleted successfully");
    });

    test("DELETE /tasks/:id returns 404 for missing task", async () => {
        const res = await request(app).delete("/tasks/999");
        expect(res.statusCode).toBe(404);
    });
});