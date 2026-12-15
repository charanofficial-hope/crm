import { Router } from 'express'
import {
  contactCreate,
  contactDelete,
  contactGet,
  contactList,
} from '../Controller/contacts.js'
import authenticate from '../Middleware/auth.js'

const router = Router()

router.use(authenticate)
router.route('/').get(contactList).post(contactCreate)
router.route('/:contactId').get(contactGet).delete(contactDelete)

export default router