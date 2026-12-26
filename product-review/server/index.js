import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const app = express()
const prisma = new PrismaClient()
const JWT_SECRET = 'infs2012-secret-key'

app.use(cors())
app.use(express.json())

// Middleware: verifies the JWT from the Authorization header.
// Sets req.user = { id } so route handlers know who is logged in.
function authenticate(req, res, next) {
  const auth = req.headers.authorization
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  try {
    req.user = jwt.verify(auth.slice(7), JWT_SECRET)
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid token' })
  }
}

// ── Auth routes ───────────────────────────────────────────────────────────────

// POST /api/auth/login — checks the email and password, then returns a JWT
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body

  // Look up the user by email
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }

  // Compare the typed password with the stored hash
  const passwordMatches = await bcrypt.compare(password, user.passwordHash)
  if (!passwordMatches) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }

  // Create a token containing the user's id
  const token = jwt.sign({ id: user.id }, JWT_SECRET)

  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email },
  })
})

// POST /api/auth/register — creates a new user, then returns a JWT
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body

  // Hash the password so the real one is never stored
  const passwordHash = await bcrypt.hash(password, 10)

  // Save the new user in the database
  const user = await prisma.user.create({ data: { name, email, passwordHash } })

  // Create a token containing the new user's id
  const token = jwt.sign({ id: user.id }, JWT_SECRET)

  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email },
  })
})

// ── Review routes ─────────────────────────────────────────────────────────────

// GET /api/reviews — returns all reviews from the database
app.get('/api/reviews', async (req, res) => {
  const reviews = await prisma.review.findMany({ orderBy: { createdAt: 'desc' } })
  res.json(reviews)
})

// POST /api/reviews — saves a new review for the logged-in user
app.post('/api/reviews', authenticate, async (req, res) => {
  const { productTitle, reviewText, rating } = req.body

  // Save the review, using the user's id from the token
  const review = await prisma.review.create({
    data: {
      productTitle,
      reviewText,
      rating: parseInt(rating),
      userId: req.user.id,
    },
  })

  res.json(review)
})

// Task 5: IDOR
// 1. What is the vulnerability?
//    The server checks whether the user is logged in but doesn't check whether
//    they own the review, which is known as IDOR.
// 2. Who could be affected, and how?
//    Anyone who has posted a review could be affected, because a logged-in user could
//    simply change the review ID in the URL and view another user's review.
// 3. What one check would you add to fix it?
//    if (req.user.id !== review.userId) return res.status(403).json({ error: 'Forbidden' })

// GET /api/reviews/:id — returns a single review by ID
app.get('/api/reviews/:id', authenticate, async (req, res) => {
  const review = await prisma.review.findUnique({
    where: { id: parseInt(req.params.id) },
  })
  if (!review) return res.status(404).json({ error: 'Not found' })

  // Only the owner of the review can view it
  if (req.user.id !== review.userId) return res.status(403).json({ error: 'Forbidden' })

  res.json(review)
})

app.listen(3001, () => console.log('Server running on http://localhost:3001'))