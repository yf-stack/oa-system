package com.atguigu.auth.controller;

import com.atguigu.auth.service.SysPostService;
import com.atguigu.common.result.Result;
import com.atguigu.model.system.SysPost;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Api(tags = "岗位管理接口")
@RestController
@RequestMapping("/admin/system/sysPost")
public class SysPostController {

    @Autowired
    private SysPostService sysPostService;

    @ApiOperation(value = "获取全部岗位")
    @GetMapping("findAll")
    public Result findAll() {
        List<SysPost> list = sysPostService.list();
        return Result.ok(list);
    }

    @ApiOperation(value = "根据id查询")
    @GetMapping("get/{id}")
    public Result get(@PathVariable Long id) {
        SysPost sysPost = sysPostService.getById(id);
        return Result.ok(sysPost);
    }
    
    @ApiOperation(value = "分页查询")
    @GetMapping("{page}/{limit}")
    public Result index(@PathVariable Long page, 
                        @PathVariable Long limit, 
                        String name, 
                        String code) {
        Page<SysPost> pageParam = new Page<>(page, limit);
        LambdaQueryWrapper<SysPost> wrapper = new LambdaQueryWrapper<>();
        if(!StringUtils.isEmpty(name)) {
            wrapper.like(SysPost::getName, name);
        }
        if(!StringUtils.isEmpty(code)) {
            wrapper.like(SysPost::getPostCode, code);
        }
        IPage<SysPost> pageModel = sysPostService.page(pageParam, wrapper);
        return Result.ok(pageModel);
    }
}
