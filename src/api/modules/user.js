import request from '../request'

export function changePassword(data) {
  return request({
    url: '/user/change-password',
    method: 'post',
    data
  })
}