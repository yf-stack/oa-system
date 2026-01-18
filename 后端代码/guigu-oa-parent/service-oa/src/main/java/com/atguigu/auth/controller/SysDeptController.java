package com.atguigu.auth.controller;

import com.atguigu.auth.service.SysDeptService;
import com.atguigu.common.result.Result;
import com.atguigu.model.system.SysDept;
import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Api(tags = "部门管理接口")
@RestController
@RequestMapping("/admin/system/sysDept")
public class SysDeptController {

    @Autowired
    private SysDeptService sysDeptService;

    @ApiOperation(value = "获取全部部门节点")
    @GetMapping("findNodes")
    public Result findNodes() {
        List<SysDept> list = sysDeptService.list();
        return Result.ok(list);
    }

    @ApiOperation(value = "根据id查询")
    @GetMapping("get/{id}")
    public Result get(@PathVariable Long id) {
        SysDept sysDept = sysDeptService.getById(id);
        return Result.ok(sysDept);
    }
}
