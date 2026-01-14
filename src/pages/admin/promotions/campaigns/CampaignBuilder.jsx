
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

const discountTypes = ['Percentage', 'Fixed', 'Buy X Get Y'];
const categories = [
    'Electronics',
    'Travel',
    'Cooking',
    'Fashion',
    'Grocery',
    'Books',
    'Sports',
    'Cabs',
];

export default function CampaignBuilder() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isValid, isSubmitting },
        trigger,
    } = useForm({
        mode: 'onBlur',            // show errors on blur
        reValidateMode: 'onChange',
        defaultValues: {
            title: '',
            description: '',
            cost: 0,
            discountType: 'Percentage',
            start: '',
            end: '',
            showInOffers: true,
            category: 'Electronics',
            image: '',               // optional; no validation
        },
    });

    // Watch start/end to run cross-field date checks
    const startVal = watch('start');
    const endVal = watch('end');

    /** Helpers for cross-field validation (React Hook Form's `validate`) */
    const parseDate = (val) => {
        const d = new Date(val);
        return Number.isNaN(d.getTime()) ? null : d;
    };
    const notInPast = (val) => {
        const d = parseDate(val);
        if (!d) return true; // leave "required" & "type" errors to the other rules
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return d >= today || 'Date cannot be in the past.';
    };
    const endAfterStart = (end) => {
        const s = parseDate(startVal);
        const e = parseDate(end);
        if (!s || !e) return true; // let other validators handle invalid format/required
        return e >= s || 'End date must be on or after the start date.';
    };

    const onNext = (data) => {
        navigate(`/admin/campaign-review`, { state: { form: data } });
    };

    /** For UX: re-run end validation when start changes */
    React.useEffect(() => {
        if (endVal) {
            trigger('end');
        }
    }, [startVal, endVal, trigger]);

    return (
        <div className="container-responsive">
            <div className="card card-padding space-y-4">
                <h2 className="text-2xl font-semibold">Campaign Builder</h2>

                <form onSubmit={handleSubmit(onNext)}>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {/* Title */}
                        <div>
                            <label className="text-sm text-gray-600">Title</label>
                            <input
                                className={`border rounded-lg px-3 py-2 w-full ${errors.title ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder="New Year Bonanza"
                                {...register('title', {
                                    required: 'Title is required.',
                                    minLength: { value: 3, message: 'Title must be at least 3 characters.' },
                                    maxLength: { value: 100, message: 'Title must be at most 100 characters.' },
                                    setValueAs: (v) => (typeof v === 'string' ? v.trim() : v),
                                })}
                            />
                            {errors.title && (
                                <p className="mt-1 text-xs text-red-600">{errors.title.message}</p>
                            )}
                        </div>

                        {/* Discount Type */}
                        <div>
                            <label className="text-sm text-gray-600">Discount Type</label>
                            <select
                                className={`border rounded-lg px-3 py-2 w-full ${errors.discountType ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                {...register('discountType', {
                                    required: 'Discount type is required.',
                                    validate: (val) =>
                                        discountTypes.includes(val) || 'Please select a valid discount type.',
                                })}
                            >
                                {discountTypes.map((dt) => (
                                    <option key={dt} value={dt}>
                                        {dt}
                                    </option>
                                ))}
                            </select>
                            {errors.discountType && (
                                <p className="mt-1 text-xs text-red-600">{errors.discountType.message}</p>
                            )}
                        </div>

                        {/* Category */}
                        <div>
                            <label className="text-sm text-gray-600">Category</label>
                            <select
                                className={`border rounded-lg px-3 py-2 w-full ${errors.category ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                {...register('category', {
                                    required: 'Category is required.',
                                    validate: (val) =>
                                        categories.includes(val) || 'Please select a valid category.',
                                })}
                            >
                                {categories.map((c) => (
                                    <option key={c} value={c}>
                                        {c}
                                    </option>
                                ))}
                            </select>
                            {errors.category && (
                                <p className="mt-1 text-xs text-red-600">{errors.category.message}</p>
                            )}
                        </div>

                        {/* Image (optional) — NO VALIDATION */}
                        <div>
                            <label className="text-sm text-gray-600">Image URL (optional)</label>
                            <input
                                className="border border-gray-300 rounded-lg px-3 py-2 w-full"
                                placeholder="https://..."
                                {...register('image')}
                            />
                            {/* No error rendering */}
                        </div>

                        {/* Cost */}
                        <div>
                            <label className="text-sm text-gray-600">Cost (points)</label>
                            <input
                                type="number"
                               
                                step={1}
                                className={`border rounded-lg px-3 py-2 w-full ${errors.cost ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                {...register('cost', {
                                    required: 'Cost is required.',
                                    valueAsNumber: true,
                                    validate: {
                                        isNumber: (v) =>
                                            Number.isFinite(v) || 'Cost must be a number.',
                                        nonNegative: (v) => v >= 0 || 'Cost cannot be negative.',
                                        integer: (v) =>
                                            Number.isInteger(v) || 'Cost must be an integer number of points.',
                                    },
                                })}
                            />
                            {errors.cost && (
                                <p className="mt-1 text-xs text-red-600">{errors.cost.message}</p>
                            )}
                        </div>

                        {/* Start Date */}
                        <div>
                            <label className="text-sm text-gray-600">Start Date</label>
                            <input
                                type="date"
                                className={`border rounded-lg px-3 py-2 w-full ${errors.start ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                {...register('start', {
                                    required: 'Start date is required.',
                                    validate: notInPast,
                                })}
                            />
                            {errors.start && (
                                <p className="mt-1 text-xs text-red-600">{errors.start.message}</p>
                            )}
                        </div>

                        {/* End Date */}
                        <div>
                            <label className="text-sm text-gray-600">End Date</label>
                            <input
                                type="date"
                                className={`border rounded-lg px-3 py-2 w-full ${errors.end ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                {...register('end', {
                                    required: 'End date is required.',
                                    validate: {
                                        notPast: notInPast,
                                        afterStart: endAfterStart,
                                    },
                                })}
                            />
                            {errors.end && (
                                <p className="mt-1 text-xs text-red-600">{errors.end.message}</p>
                            )}
                        </div>

                        {/* Show in offers */}
                        <div className="flex items-center gap-2">
                            <input id="showInOffers" type="checkbox" {...register('showInOffers')} />
                            <label htmlFor="showInOffers" className="text-sm text-gray-700">
                                Add to Offers page after launch
                            </label>
                        </div>
                    </div>

                    {/* Description (full width) */}
                    <div className="mt-4">
                        <label className="text-sm text-gray-600">Description</label>
                        <textarea
                            rows={4}
                            className={`border rounded-lg px-3 py-2 w-full ${errors.description ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="Describe the campaign, terms, eligibility, etc."
                            {...register('description', {
                                required: 'Description is required.',
                                minLength: { value: 10, message: 'Description must be at least 10 characters.' },
                                maxLength: { value: 1000, message: 'Description must be at most 1000 characters.' },
                                setValueAs: (v) => (typeof v === 'string' ? v.trim() : v),
                            })}
                        />
                        {errors.description && (
                            <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex gap-2">
                        <button
                            type="submit"
                            className={`btn-primary btn-lg ${(!isValid || isSubmitting) ? 'opacity-60 cursor-not-allowed' : ''}`}
                            disabled={!isValid || isSubmitting}
                        >
                            Next: Audience
                        </button>
                        <button
                            type="button"
                            className="btn-outline btn-lg"
                            onClick={() => navigate('/promotions')}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
