<?php

namespace STM_CALC\backend\includes\Controllers;

class STM_Rest_Api_Callbacks
{
    public function stm_save_styles_callback($data)
    {
        $params = $data->get_json_params();

        $id     = $params['id'];
        $styles = $params['styles'];
        $fields = $params['fields'];

        update_post_meta($id,'ccb-custom-styles', ccb_sanitize_array($styles));
        update_post_meta($id,'ccb-custom-fields', ccb_sanitize_array($fields));

        wp_send_json(['success' => true, 'message' => 'styles saved successfully']);
    }

    public function stm_edit_existing_callback($data)
    {
        $params = $data->get_json_params();

        $id = $params['id'];
        $post = get_post_meta($id);
        $formula = unserialize($post['stm-formula'][0]);

        if(!(isset($post['ccb_version'][0]) && $post['ccb_version'][0] == CALC_VERSION)){
            update_post_meta($id,'ccb_version', CALC_VERSION);
            update_post_meta($id, 'ccb-custom-fields', STM_CustomFields::custom_fields());
            update_post_meta($id, 'ccb-custom-styles', STM_CustomFields::custom_default_styles());
        }

        $styles   =  !empty(get_post_meta($id, 'ccb-custom-styles')[0]) ? apply_filters('ccb-custom-styles', ['data' => get_post_meta($id, 'ccb-custom-styles')[0], 'id' => $id])  : apply_filters('ccb-custom-styles', ['data' => STM_CustomFields::custom_default_styles(), 'id' => $id]) ;
        $defaults =  !empty(get_post_meta($id, 'ccb-custom-fields')[0]) ? apply_filters('ccb-custom-fields', ['data' => get_post_meta($id, 'ccb-custom-fields')[0], 'id' => $id])  : apply_filters('ccb-custom-fields', ['data' => STM_CustomFields::custom_fields(), 'id' => $id]) ;

        if (!empty($post)) {
            $temp['id'] = $id;
            $temp['project_name'] = get_the_title($id);
            $temp['field'] = unserialize($post['stm-fields'][0]);
            $temp['defaults'] = $styles['data'];
            $temp['custom_fields'] = $defaults['data'];
            $temp['settings'] = get_option('stm_ccb_form_settings_' . $id);

            wp_send_json(['success' => true, 'message' => ['field' => $temp, 'formula' => $formula]]);
        } else {
            wp_send_json(['success' => false, 'message' => 'post not found']);
        }

    }

    public function stm_duplicate_calc_callback($data)
    {
        $response = [
            'listings' => [],
            'success' => false,
            'message' => 'Invalid id',
        ];

        $params = $data->get_json_params();
        $id = $params['id'];

        if (!empty($id)) {
            $post = get_post_meta($id);
            $title = get_the_title($id);
            $fields = unserialize($post['stm-fields'][0]);
            $formula = unserialize($post['stm-formula'][0]);
            $settings = get_option('stm_ccb_form_settings_' . $id);
            $custom   = get_post_meta($id, 'ccb-custom-fields');
            $styles   = get_post_meta($id, 'ccb-custom-styles');
            stm_update_or_create_post($fields, $title, $formula, $settings, $custom, $styles);

            $main = [];
            foreach (stm_calc_get_all_posts('cost-calc') as $key => $value) {
                $temp = [];
                $post = get_post_meta($key);
                $temp['id'] = $key;
                $temp['project_name'] = !empty($value) ? $value : 'name is empty';
                $temp['field'] = unserialize($post['stm-fields'][0]);
                $main[] = $temp;
            }


            $response['success'] = true;
            $response['listings'] = $main;
            $response['message'] = 'Post duplicated successfully';
        }

        wp_send_json($response);
        die();
    }

    public function stm_remove_existing_callback($data)
    {
        $params = $data->get_json_params();
        wp_delete_post($params['id']);
        delete_post_meta($params['id'], 'cost-calc');
        wp_send_json(['success' => true, 'message' => $params]);
    }

    public function stm_get_listing_callback()
    {
        // getting woo products
        $all_products = [];
        $all_products = apply_filters('ccb_getting_woo_products', $all_products);

        // getting contact forms 7
        $forms[] = ['ID' => '', 'title' => 'Contact-form 7 not found'];
        $forms = apply_filters('ccb_getting_contact_forms', $forms);

        // getting all the calculators
        $main = [];
        $calc_posts = stm_calc_get_all_posts('cost-calc');
        foreach ($calc_posts as $key => $value) {
            $temp = [];
            $post = get_post_meta($key);
            $temp['id'] = $key;
            $temp['project_name'] = !empty($value) ? $value : 'name is empty';
            $temp['field'] = unserialize($post['stm-fields'][0]);
            $main[] = $temp;
        }

        wp_send_json(['success' => true, 'message' => ['main' => $main, 'forms' => $forms, 'products' => $all_products]]);
    }

    public function stm_auto_calc($data) {

        $result = ['success' => false, 'message' => 'post auto calc not found'];
        $post = self::get_data($data['id']);
        if(!empty($post)){
            $result['success'] = true;
            $result['message'] = $post;
        }

        wp_send_json($result);
    }

    public static function get_data($id)
    {
        $post = get_post_meta($id);
        $form = get_option('stm_ccb_form_settings_' . $id);

        $args = [
            'currency' => isset($form[0]['currency']['currency']) ? $form[0]['currency']['currency'] : '$',
            'num_after_integer' => isset($form[0]['currency']['num_after_integer']) ? $form[0]['currency']['num_after_integer'] : 2,
            'decimal_separator' => isset($form[0]['currency']['decimal_separator']) ? $form[0]['currency']['decimal_separator'] : '.',
            'thousands_separator' => isset($form[0]['currency']['thousands_separator']) ? $form[0]['currency']['thousands_separator'] : ',',
            'currency_position' => isset($form[0]['general']['currencyPosition']) ? $form[0]['general']['currencyPosition'] : 'left_with_space',
        ];

        if (!empty($post) && isset($post['stm-fields'])) {
            $post['stm-fields'] = unserialize($post['stm-fields'][0]);
            foreach ($post['stm-formula'] as $key => $value) {
                $post['stm-formula'] = unserialize($value);
            }

            $post['currency_settings'] = $args;
            return $post;
        }

        return [];
    }

    public function stm_save_calc($data)
    {
        $params = $data->get_json_params();
        $formula = (isset($params['formula'])) ? $params['formula'] : [];
        $extra = (isset($params['extraInfo'])) ? $params['extraInfo'] : [];
        $settings = (isset($params['settings'])) ? $params['settings'] : [];
        $data = (isset($params['readyFields'])) ? $params['readyFields'] : [];

        $calc_posts = stm_calc_get_all_posts('cost-calc');

        if (empty($calc_posts) || empty($extra[0])) {
            $id = stm_update_or_create_post(ccb__sanitize_array($data), $extra, $formula, $settings);
        } else {
            $id = (int)$extra[0];
            update_option('stm_ccb_form_settings_' . $extra[0], $settings);
            foreach ($calc_posts as $key => $value) {
                if ($key === (int)$extra[0]) {
                    $calc_update = ['ID' => $key, 'post_title' => $extra[1]];
                    wp_update_post($calc_update);
                    update_post_meta($key, 'stm-fields', ccb__sanitize_array($data));
                    update_post_meta($key, 'stm-name', $extra[1]);
                    update_post_meta($key, 'stm-formula', $formula);
                }
            }
        }
        wp_send_json(['success' => true, 'message' => 'Form created successfully', 'calc_id' => $id]);
    }
}