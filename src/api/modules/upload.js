import request from '../request'

export function uploadImage(file) {
  const formData = new FormData()
  formData.append('file', file)
  
  return request({
    url: '/upload',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export function deleteImage(filename) {
  return request({
    url: '/upload/delete',
    method: 'delete',
    params: { filename }
  })
}