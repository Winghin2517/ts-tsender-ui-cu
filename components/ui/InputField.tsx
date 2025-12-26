import React, { ChangeEvent } from 'react';

interface InputProps {
    label: string;
    placeholder?: string;
    value: string | number;
    type?: string;
    large?: boolean;
    onChange: (value: string) => void;
}

export const Input = ({
    label,
    placeholder,
    value,
    type = "text",
    large = false,
    onChange
}: InputProps) => {

    // Helper to handle the event and just return the string value
    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        onChange(e.target.value);
    };

    const inputStyle: React.CSSProperties = {
        width: '100%',
        padding: '12px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        fontSize: '1rem',
        marginTop: '5px',
        fontFamily: 'inherit'
    };

    return (
        <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: '600', fontSize: '0.9rem', color: '#555' }}>
                {label}
            </label>

            {large ? (
                <textarea
                    placeholder={placeholder}
                    value={value}
                    onChange={handleChange}
                    rows={5}
                    style={{ ...inputStyle, resize: 'vertical' }}
                />
            ) : (
                <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={handleChange}
                    style={inputStyle}
                />
            )}
        </div>
    );
};