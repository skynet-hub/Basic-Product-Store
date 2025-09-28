import { Button, Container, Flex, HStack, LightMode, Text, useColorMode } from '@chakra-ui/react'
import { Link } from 'react-router-dom'

import { PlusSquareIcon } from '@chakra-ui/icons'
import {IoMoon} from 'react-icons/io5'
import {LuSun} from 'react-icons/lu'

function NavBar() {
    const {colorMode, toggleColorMode} = useColorMode()
  return (
    <Container maxW='1140px' px='4'>
        <Flex h="16" justifyContent="space-between" alignItems="center" flexDir={{
            base: "column",
            sm:  "row"
        }}>
            <Text fontSize={{base: "22",sm: "28"}}
              fontWeight={"bold"}
              textTransform={"uppercase"}
              textAlign={"center"}
              bgGradient={"linear(to-r, cyan.400, blue.500)"}
              bgClip={"text"}
            >
                <Link to={"/"}>Product Store 🛒</Link>
            </Text>

            <HStack alignItems={"center"} spacing={"2"}>
                <Link to={"/create"}>
                  <Button>
                      <PlusSquareIcon fontSize={"20"} />
                  </Button>
                </Link>
                <Button onClick={toggleColorMode}>
                    {colorMode === 'light' ? <IoMoon /> : <LuSun fontSize="20" />}
                </Button>
            </HStack>
        </Flex>
    </Container>
  )
}

export default NavBar