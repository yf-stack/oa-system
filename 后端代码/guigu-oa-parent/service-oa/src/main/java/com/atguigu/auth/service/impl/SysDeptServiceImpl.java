package com.atguigu.auth.service.impl;

import com.atguigu.auth.mapper.SysDeptMapper;
import com.atguigu.auth.service.SysDeptService;
import com.atguigu.model.system.SysDept;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

@Service
public class SysDeptServiceImpl extends ServiceImpl<SysDeptMapper, SysDept> implements SysDeptService {
}
