package com.atguigu.auth.service.impl;

import com.atguigu.auth.mapper.SysPostMapper;
import com.atguigu.auth.service.SysPostService;
import com.atguigu.model.system.SysPost;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

@Service
public class SysPostServiceImpl extends ServiceImpl<SysPostMapper, SysPost> implements SysPostService {
}
