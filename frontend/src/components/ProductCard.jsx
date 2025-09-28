import React from 'react'
import {Box,Heading, HStack, IconButton, Image, Input, Button, 
       ModalBody, ModalCloseButton, ModalContent, ModalHeader, Modal,
       ModalOverlay, Text, useColorModeValue, useToast, VStack,
       ModalFooter} from '@chakra-ui/react'
import { DeleteIcon, EditIcon } from '@chakra-ui/icons'
import { useProductStore } from '../../store/product'
import { useDisclosure } from '@chakra-ui/react'
import { useState } from 'react'

function ProductCard({product}) {
    const textColor = useColorModeValue("gray.600", "gray.200")
    const bg = useColorModeValue("white", "gray.800")
    const { isOpen, onOpen, onClose } = useDisclosure()
    const {deleteProduct, updateProduct} = useProductStore()
    const toast = useToast()
    const [updatedProduct, setUpdatedProduct] = useState(product)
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

    const handleUpdateProduct = async (pid, updatedProduct) => {
        const {success} = await updateProduct(pid, updatedProduct)
        if (!success){
            toast({
                title: "Error",
                description: "Error updating product",
                status: "error",
                duration: 5000,
                isClosable: true
            })
        } else {
            toast({
                title: "Success",
                description: "Product updated Successfully!",
                status: "success",
                duration: 5000,
                isClosable: true
            })
        }
        onClose()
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
                <IconButton icon={<EditIcon />} colorScheme='blue' onClick={onOpen}  />
                <IconButton icon={<DeleteIcon />} colorScheme='red' onClick={() => handleDelete(product._id)} />
            </HStack>
        </Box>

        <Modal isOpen={isOpen} onClose={onClose}>
            <ModalOverlay />
            <ModalContent>
                <ModalHeader>Update Product</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                    <VStack spacing={8}>
                        <Input 
                          name='name'
                          placeholder='Product Name'
                          value={updatedProduct.name}
                           onChange={e => setUpdatedProduct({...updatedProduct, name: e.target.value})}
                        />
                        <Input 
                          name='price'
                          placeholder='Product Price'
                          type='Number'
                          value={updatedProduct.price}
                           onChange={e => setUpdatedProduct({...updatedProduct, price: e.target.value})}
                        />
                        <Input 
                          name='Image URL'
                          placeholder='Product Image'
                          value={updatedProduct.image}
                          onChange={e => setUpdatedProduct({...updatedProduct, image: e.target.value})}
                        />
                    </VStack>
                </ModalBody>
                <ModalFooter>
                    <Button colorScheme='blue' mr={3} onClick={() => handleUpdateProduct(product._id, updatedProduct)}>
                        Update
                    </Button>
                    <Button variant='ghost' onClick={onClose}>Close</Button>
                </ModalFooter>
            </ModalContent>

        </Modal>

    </Box>
  )
}

export default ProductCard