package com.atguigu.common.utils;

import org.springframework.context.MessageSource;
import org.springframework.context.i18n.LocaleContextHolder;

/**
 * 国际化消息工具类
 */
public class MessageUtils {

    private static MessageSource messageSource;

    public static void setMessageSource(MessageSource messageSource) {
        MessageUtils.messageSource = messageSource;
    }

    /**
     * 获取国际化消息
     * @param code 消息键
     * @return 消息内容
     */
    public static String get(String code) {
        if (messageSource == null) {
            return null;
        }
        try {
            return messageSource.getMessage(code, null, LocaleContextHolder.getLocale());
        } catch (Exception e) {
            return null;
        }
    }
}
