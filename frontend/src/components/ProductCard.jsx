import React from 'react'
import {Box, Heading, HStack, Icon, IconButton, Image, Text, useColorModeValue, useToast} from '@chakra-ui/react'
import { DeleteIcon, EditIcon } from '@chakra-ui/icons'
import { useProductStore } from '../../store/product'

function ProductCard({product}) {
    const textColor = useColorModeValue("gray.600", "gray.200")
    const bg = useColorModeValue("white", "gray.800")
    const {deleteProduct} = useProductStore()
    const toast = useToast()
    const handleDelete = async (pid) => {
        const {success, message} = await deleteProduct(pid)
        
        if (!success){
            toast({
                title: "Error",
                description: message,
                status: "error",
                duration: 5000,
                isClosable: true
            })
        } else {
            toast({
                title: "Success",
                description: message,
                status: "success",
                duration: 5000,
                isClosable: true
            })
        }
    }
  return (
    <Box
      shadow={'xl'}
      rounded={'lg'}
      overflow={'hidden'}
      transition={'all 0.3s'}
      _hover={{transform: 'translateY(-5px)', shadow: 'xl'}}
      bg={bg}
    >
        <Image src={product.image} alt={product.name} w={'full'} h={48} objectFit={'cover'}></Image>

        <Box p={4}>
            <Heading as={'h3'} size={'md'} mb={'2'}>{product.name}</Heading>
            <Text fontWeight={'bold'} fontSize={'xl'} mb={4} color={textColor}>R{product.price}</Text>
            <HStack spacing={2}>
                <IconButton icon={<EditIcon />} colorScheme='blue'  />
                <IconButton icon={<DeleteIcon />} colorScheme='red' onClick={() => handleDelete(product._id)} />
            </HStack>
        </Box>

    </Box>
  )
}

export default ProductCard