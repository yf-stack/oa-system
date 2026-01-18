package com.atguigu.common.config.i18n;

import com.atguigu.common.utils.MessageUtils;
import org.springframework.context.ApplicationListener;
import org.springframework.context.MessageSource;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.stereotype.Component;

@Component
public class MessageUtilsInitializer implements ApplicationListener<ContextRefreshedEvent> {

    @Override
    public void onApplicationEvent(ContextRefreshedEvent event) {
        // Use the context from the event to avoid premature injection
        if (event.getApplicationContext().getParent() == null) { // Ensure it's the root context
             try {
                 MessageSource messageSource = event.getApplicationContext().getBean(MessageSource.class);
                 MessageUtils.setMessageSource(messageSource);
             } catch (Exception e) {
                 // ignore or log
                 e.printStackTrace();
             }
        }
    }
}
