import { Router } from 'express'
import {
  userDel,
  userGet,
  userList,
  userReg,
  userSignin,
  userUpd,
} from '../Controller/users.js'
import authenticate from '../Middleware/auth.js'

const router = Router()

router.get('/', authenticate, userList)
router.post('/register', userReg)
router.post('/login', userSignin)

router
  .route('/me')
  .get(authenticate, userGet)
  .patch(authenticate, userUpd)
  .delete(authenticate, userDel)

export default router