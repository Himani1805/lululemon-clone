import { Box, Button, Heading, Input, Text } from '@chakra-ui/react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(() => localStorage.getItem('lulu_user') || '')
  const navigate = useNavigate()

  const login = (e) => {
    e.preventDefault()
    if (!email || !password) return
    localStorage.setItem('lulu_user', email)
    setUser(email)
    navigate('/')
  }

  const logout = () => {
    localStorage.removeItem('lulu_user')
    setUser('')
  }

  if (user) {
    return (
      <Box maxW="520px" mx="auto" px={4} py={20} textAlign="center">
        <Heading fontSize="24px" fontWeight="800">Hi, {user}</Heading>
        <Text mt={3} color="gray.600" fontSize="sm">You are signed in.</Text>
        <Button mt={6} bg="black" color="white" borderRadius="full" px={8} onClick={logout}>Sign out</Button>
      </Box>
    )
  }

  return (
    <Box maxW="520px" mx="auto" px={4} py={14}>
      <Heading fontSize="28px" fontWeight="800">Sign in</Heading>
      <Text mt={2} color="gray.600" fontSize="sm">Demo login — any email and password will work. Stored only in your browser.</Text>
      <Box as="form" onSubmit={login} mt={6} border="1px solid" borderColor="gray.200" borderRadius="16px" p={6} bg="white">
        <Text fontSize="sm" fontWeight="700" mb={1}>Email</Text>
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
        <Text fontSize="sm" fontWeight="700" mt={4} mb={1}>Password</Text>
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
        <Button type="submit" w="100%" mt={6} h="48px" bg="black" color="white" borderRadius="full">Sign in</Button>
      </Box>
    </Box>
  )
}
