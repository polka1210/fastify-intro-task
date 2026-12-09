import { generateToken, buildIdGenerator } from "../utils.js";

export default (app) => {
  const users = [];

  const generateId = buildIdGenerator();

  app.get("/users/new", (req, res) => res.view("src/views/users/new"));

  // BEGIN (write your solution here)
  app.post('/users', async (request, reply) => {
    const { firstName, lastName, email } = request.body; // проверьте имена в new.pug
    const id = generateId();
    const token = generateToken();

    const user = { id, firstName, lastName, email, token };
    users.push(user);

    reply.setCookie('token', token, { path: '/' });
    return reply.redirect(`/users/${id}`);
  });

  app.get('/users/:id', async (request, reply) => {
    const { id } = request.params;
    const token = request.cookies.token;

    const user = users.find((u) => String(u.id) === String(id));

    if (!user || user.token !== token) {
      return reply.code(404).type('text/plain').send('User not found');
    }

    return reply.view('src/views/users/show.pug', { user }); // <-- полный путь
  });
  // END
};
