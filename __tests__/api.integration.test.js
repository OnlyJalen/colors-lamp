/**
 * @jest-environment node
 */

test("Ping API returns valid JSON structure", async () => {
  const response = await fetch("http://127.0.0.1:8000/LAMPAPI/Ping.php");
  const data = await response.json();

  expect(response.status).toBe(200);
  expect(data).toHaveProperty("success");
  expect(data).toHaveProperty("message");
  expect(data.success).toBe(true);
});
